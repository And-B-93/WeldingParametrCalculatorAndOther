export interface OpticsInput {
  fiberDiameterUm: number;
  bppMmMrad: number;
  collimatorFocalLengthMm: number;
  focusingFocalLengthMm: number;
  focusDepthMm: number;
  powerKw: number;
  speedMmPerSecond: number;
  thicknessMm: number;
}

export type OpticsField = keyof OpticsInput;
export type OpticsForm = Record<OpticsField, string>;
export type OpticsErrors = Partial<Record<OpticsField, string>>;

const rules: Record<OpticsField, "positive" | "nonnegative" | "signed"> = {
  fiberDiameterUm: "positive",
  bppMmMrad: "positive",
  collimatorFocalLengthMm: "positive",
  focusingFocalLengthMm: "positive",
  focusDepthMm: "signed",
  powerKw: "nonnegative",
  speedMmPerSecond: "positive",
  thicknessMm: "nonnegative",
};

function validateValue(value: number, field: OpticsField): string | undefined {
  if (!Number.isFinite(value)) return "Введите конечное число.";
  if (rules[field] === "positive" && value <= 0) return "Значение должно быть больше нуля.";
  if (rules[field] === "nonnegative" && value < 0) return "Значение не может быть отрицательным.";
}

export function parseOpticsForm(form: OpticsForm): { input: OpticsInput | null; errors: OpticsErrors } {
  const errors: OpticsErrors = {};
  const read = (field: OpticsField) => {
    const raw = form[field].trim();
    const value = Number(raw);
    const error = raw === "" ? "Поле не заполнено." : validateValue(value, field);
    if (error) errors[field] = error;
    return value;
  };

  const input: OpticsInput = {
    fiberDiameterUm: read("fiberDiameterUm"),
    bppMmMrad: read("bppMmMrad"),
    collimatorFocalLengthMm: read("collimatorFocalLengthMm"),
    focusingFocalLengthMm: read("focusingFocalLengthMm"),
    focusDepthMm: read("focusDepthMm"),
    powerKw: read("powerKw"),
    speedMmPerSecond: read("speedMmPerSecond"),
    thicknessMm: read("thicknessMm"),
  };

  return { input: Object.keys(errors).length ? null : input, errors };
}

function beamDiameterAt(focusDiameterMm: number, zMm: number, rayleighRangeMm: number) {
  return focusDiameterMm * Math.hypot(1, zMm / rayleighRangeMm);
}

function averagePowerDensityWPerCm2(powerKw: number, diameterMm: number) {
  if (powerKw === 0) return 0;
  const radiusCm = diameterMm / 20;
  const areaCm2 = Math.PI * radiusCm ** 2;
  return powerKw * 1_000 / areaCm2;
}

export function calculateOptics(input: OpticsInput) {
  const {
    fiberDiameterUm, bppMmMrad, collimatorFocalLengthMm, focusingFocalLengthMm,
    focusDepthMm, powerKw, speedMmPerSecond, thicknessMm,
  } = input;
  if ((Object.keys(rules) as OpticsField[]).some((field) => validateValue(input[field], field))) {
    return null;
  }

  const fiberDiameterMm = fiberDiameterUm / 1_000;
  const bppMmRad = bppMmMrad / 1_000;
  const focusDiameterMm = fiberDiameterMm * (focusingFocalLengthMm / collimatorFocalLengthMm);
  // Приближение тонких линз и малых углов; BPP = радиус перетяжки × полуугол.
  const lensDiameterMm = (4 * bppMmRad * collimatorFocalLengthMm) / fiberDiameterMm;
  const rayleighRangeMm = (focusDiameterMm / 2) ** 2 / bppMmRad;
  if ([focusDiameterMm, lensDiameterMm, rayleighRangeMm].some((x) => !Number.isFinite(x) || x <= 0)) return null;

  // Положительное смещение — над поверхностью, отрицательное — вглубь детали.
  // Это оптическая оценка по модели распространения, не расчёт ширины шва.
  const surfaceDiameterMm = beamDiameterAt(focusDiameterMm, focusDepthMm, rayleighRangeMm);
  const rootDiameterMm = beamDiameterAt(focusDiameterMm, thicknessMm + focusDepthMm, rayleighRangeMm);
  const result = {
    focusDiameterMm, lensDiameterMm, rayleighRangeMm, surfaceDiameterMm, rootDiameterMm,
    lensPowerDensityWPerCm2: averagePowerDensityWPerCm2(powerKw, lensDiameterMm),
    surfacePowerDensityWPerCm2: averagePowerDensityWPerCm2(powerKw, surfaceDiameterMm),
    specificEnergyJPerMm: (powerKw * 1_000) / speedMmPerSecond,
  };

  return Object.values(result).every(Number.isFinite) && Number.isFinite(2 * rayleighRangeMm)
    ? result
    : null;
}

export function generateBeamProfile(
  focusDiameterMm: number,
  rayleighRangeMm: number,
  rangeMm = 100,
  steps = 400,
): { z: number; radius: number }[] {
  if (
    ![focusDiameterMm, rayleighRangeMm, rangeMm].every((x) => Number.isFinite(x) && x > 0) ||
    !Number.isInteger(steps) || steps < 2 || steps > 10_000 ||
    !Number.isFinite(beamDiameterAt(focusDiameterMm, rangeMm, rayleighRangeMm))
  ) return [];

  // Чётное число интервалов гарантирует точку z = 0 в центре профиля.
  const intervals = steps + steps % 2;
  return Array.from({ length: intervals + 1 }, (_, index) => {
    const z = rangeMm * (2 * index / intervals - 1);
    return { z, radius: beamDiameterAt(focusDiameterMm, z, rayleighRangeMm) / 2 };
  });
}
