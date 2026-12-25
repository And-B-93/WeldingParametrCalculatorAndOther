import { parseDecimal } from "./parseDecimal";
import type { OpticsInput } from "../utils/formulasForLaserOptics";

export type OpticsField = keyof OpticsInput;
export type OpticsForm = Record<OpticsField, string>;
export type OpticsErrors = Partial<Record<OpticsField, string>>;

const rules: Record<OpticsField, "positive" | "nonnegative" | "independent"> = {
  fiberDiameterUm: "positive",
  bppMmMrad: "positive",
  collimatorFocalLengthMm: "positive",
  focusingFocalLengthMm: "positive",
  focusDepthMm: "independent",
  powerKw: "nonnegative",
  speedMmPerSecond: "positive",
  thicknessMm: "nonnegative",
};

const messages = {
  notFinite: "Введите конечное число.",
  notPositive: "Значение должно быть больше нуля.",
  negative: "Значение не может быть отрицательным.",
};

function getOpticsValueIssue(
  value: number,
  field: OpticsField,
): keyof typeof messages | undefined {
  if (!Number.isFinite(value)) return "notFinite";
  if (rules[field] === "positive" && value <= 0) return "notPositive";
  if (rules[field] === "nonnegative" && value < 0) return "negative";
}

export function parseOpticsForm(form: OpticsForm): { input: OpticsInput | null; errors: OpticsErrors } {
  const errors: OpticsErrors = {};
  const read = (field: OpticsField) => {
    const raw = form[field].trim();
    const value = parseDecimal(raw);
    if (value === null) {
      errors[field] = raw === "" ? "Поле не заполнено." : "Введите десятичное число.";
      return 0;
    }

    const issue = getOpticsValueIssue(value, field);
    if (issue) errors[field] = messages[issue];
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
