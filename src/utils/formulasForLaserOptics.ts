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

function beamDiameterAt(focusDiameterMm: number, zMm: number, rayleighRangeMm: number) {
  // Диаметр пятна на расстоянии z от фокуса.
  return focusDiameterMm * Math.hypot(1, zMm / rayleighRangeMm);
}

function averagePowerDensityWPerCm2(powerKw: number, diameterMm: number) {
  if (powerKw === 0) return 0;
  // Радиус пятна в сантиметрах из диаметра в миллиметрах.
  const radiusCm = diameterMm / 20;
  // Площадь круглого пятна в квадратных сантиметрах.
  const areaCm2 = Math.PI * radiusCm ** 2;
  // Средняя плотность мощности: мощность в ваттах делим на площадь пятна.
  return powerKw * 1_000 / areaCm2;
}

export function calculateOptics(input: OpticsInput) {
  const {
    fiberDiameterUm, bppMmMrad, collimatorFocalLengthMm, focusingFocalLengthMm,
    focusDepthMm, powerKw, speedMmPerSecond, thicknessMm,
  } = input;

  // Перевод диаметра волокна из микрометров в миллиметры.
  const fiberDiameterMm = fiberDiameterUm / 1_000;
  // Перевод BPP из мм·мрад в мм·рад.
  const bppMmRad = bppMmMrad / 1_000;
  // Диаметр пятна в фокусе: диаметр волокна умножаем на отношение фокусных расстояний.
  const focusDiameterMm = fiberDiameterMm * (focusingFocalLengthMm / collimatorFocalLengthMm);
  // Приближение тонких линз и малых углов; BPP = радиус перетяжки × полуугол.
  // Диаметр пучка на линзе в миллиметрах.
  const lensDiameterMm = (4 * bppMmRad * collimatorFocalLengthMm) / fiberDiameterMm;
  // Длина Рэлея: расстояние от фокуса, на котором диаметр вырастает в √2 раза.
  const rayleighRangeMm = (focusDiameterMm / 2) ** 2 / bppMmRad;

  // Положительное смещение — над поверхностью, отрицательное — вглубь детали.
  // Это оптическая оценка по модели распространения, не расчёт ширины шва.
  // Диаметр пятна на поверхности детали.
  const surfaceDiameterMm = beamDiameterAt(focusDiameterMm, focusDepthMm, rayleighRangeMm);
  // Диаметр пятна на глубине корня: к координате поверхности добавляем толщину детали.
  const rootDiameterMm = beamDiameterAt(focusDiameterMm, thicknessMm + focusDepthMm, rayleighRangeMm);
  return {
    focusDiameterMm, lensDiameterMm, rayleighRangeMm, surfaceDiameterMm, rootDiameterMm,
    // Средняя плотность мощности на линзе в Вт/см².
    lensPowerDensityWPerCm2: averagePowerDensityWPerCm2(powerKw, lensDiameterMm),
    // Средняя плотность мощности на поверхности детали в Вт/см².
    surfacePowerDensityWPerCm2: averagePowerDensityWPerCm2(powerKw, surfaceDiameterMm),
    // Энергия на миллиметр шва: мощность в ваттах делим на скорость в мм/с.
    specificEnergyJPerMm: (powerKw * 1_000) / speedMmPerSecond,
  };
}

export function generateBeamProfile(
  focusDiameterMm: number,
  rayleighRangeMm: number,
  rangeMm = 100,
  steps = 400,
): { z: number; radius: number }[] {
  // Чётное число интервалов гарантирует точку z = 0 в центре профиля.
  const intervals = steps + steps % 2;
  // Точек на одну больше, чем интервалов, чтобы включить оба края профиля.
  return Array.from({ length: intervals + 1 }, (_, index) => {
    // Координата точки вдоль луча: от −rangeMm до +rangeMm.
    const z = rangeMm * (2 * index / intervals - 1);
    // Радиус пучка в этой точке: половина рассчитанного диаметра.
    return { z, radius: beamDiameterAt(focusDiameterMm, z, rayleighRangeMm) / 2 };
  });
}
