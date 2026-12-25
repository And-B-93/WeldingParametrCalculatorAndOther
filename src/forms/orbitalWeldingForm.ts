import { parseDecimal } from "./parseDecimal";
import type { OrbitalInput } from "../utils/formulasForOrbitalWelding";

export type OrbitalField = keyof OrbitalInput;
export type OrbitalForm = Record<OrbitalField, string>;
export type OrbitalErrors = Partial<Record<OrbitalField, string>>;

export function parseOrbitalWeldingForm(form: OrbitalForm): { input: OrbitalInput | null; errors: OrbitalErrors } {
  const errors: OrbitalErrors = {};

  function readNumber(key: OrbitalField): number {
    const raw = form[key].trim();
    const value = parseDecimal(raw);
    if (!raw) errors[key] = "Заполните поле.";
    else if (value === null) errors[key] = "Введите десятичное число.";
    return value ?? 0;
  }

  const input: OrbitalInput = {
    speedMPerMin: readNumber("speedMPerMin"),
    diameterMm: readNumber("diameterMm"),
    programStartDeg: readNumber("programStartDeg"),
    laserOnDeg: readNumber("laserOnDeg"),
    programEndDeg: readNumber("programEndDeg"),
    riseMs: readNumber("riseMs"),
    fallMs: readNumber("fallMs"),
    wireStartDelayMs: readNumber("wireStartDelayMs"),
    wireEndLeadMs: readNumber("wireEndLeadMs"),
  };

  const ensure = (key: OrbitalField, invalid: boolean, message: string) => {
    if (!errors[key] && invalid) errors[key] = message;
  };
  ensure("speedMPerMin", input.speedMPerMin <= 0, "Скорость должна быть больше нуля.");
  ensure("diameterMm", input.diameterMm <= 0, "Диаметр должен быть больше нуля.");
  ensure("programEndDeg", input.programEndDeg < 0 || input.programEndDeg > 400, "Допустимо от 0 до 400°.");
  ensure("programEndDeg", !errors.programStartDeg && input.programEndDeg <= input.programStartDeg, "Конец должен быть дальше начала программы.");
  ensure("laserOnDeg", (!errors.programStartDeg && input.laserOnDeg < input.programStartDeg) || (!errors.programEndDeg && input.laserOnDeg > input.programEndDeg), "Включение лазера должно быть между началом и концом программы.");
  for (const key of ["riseMs", "fallMs", "wireStartDelayMs", "wireEndLeadMs"] as const) {
    ensure(key, input[key] < 0, "Время не может быть отрицательным.");
  }
  return { input: Object.keys(errors).length ? null : input, errors };
}
