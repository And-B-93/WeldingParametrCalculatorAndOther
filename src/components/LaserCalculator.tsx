import {
  calculateOptics,
  generateBeamProfile,
  type OpticsInput,
} from "../utils/calculatorForlaserOptics";
import { BeamProfileChart } from "./BeamProfileChart";

export default function LaserCalculator({ input }: { input: OpticsInput }) {
  const result = calculateOptics(input);
  if (!result) {
    return <p role="status">Для таких значений невозможно получить конечный результат.</p>;
  }

  const profileData = generateBeamProfile(result.focusDiameterMm, result.rayleighRangeMm);
  const values = [
    ["Диаметр луча в фокусе", result.focusDiameterMm, 3, "мм"],
    ["Диаметр пятна на поверхности линзы", result.lensDiameterMm, 1, "мм"],
    ["Средняя плотность мощности на линзе", result.lensPowerDensityWPerCm2, 3, "Вт/см²"],
    ["Полная длина перетяжки (2zR)", 2 * result.rayleighRangeMm, 3, "мм"],
    ["Диаметр луча на поверхности детали", result.surfaceDiameterMm, 3, "мм"],
    ["Расчётный диаметр луча на глубине корня", result.rootDiameterMm, 3, "мм"],
    ["Средняя плотность мощности на детали", result.surfacePowerDensityWPerCm2, 3, "Вт/см²"],
    ["Удельная энергия вдоль шва", result.specificEnergyJPerMm, 1, "Дж/мм"],
  ] as const;

  return (
    <>
      {values.map(([label, value, precision, unit]) => (
        <div key={label}>{label}: {value.toFixed(precision)} {unit}</div>
      ))}
      <BeamProfileChart data={profileData} />
    </>
  );
}
