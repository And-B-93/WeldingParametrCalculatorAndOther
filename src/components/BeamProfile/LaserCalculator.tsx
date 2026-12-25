import {
  calculateOptics,
  generateBeamProfile,
  type OpticsInput,
} from "../../utils/formulasForLaserOptics";
import { BeamProfileChart } from "./BeamProfileChart";

export default function LaserCalculator({
  input,
}: {
  input: OpticsInput | null;
}) {
  const calculated = input && calculateOptics(input);
  // Не показываем результаты, если вычисления вышли за допустимый диапазон чисел.
  const result =
    calculated &&
    calculated.focusDiameterMm > 0 &&
    calculated.lensDiameterMm > 0 &&
    calculated.rayleighRangeMm > 0 &&
    Object.values(calculated).every(Number.isFinite) &&
    Number.isFinite(2 * calculated.rayleighRangeMm)
      ? calculated
      : null;

  const profile = result
    ? generateBeamProfile(result.focusDiameterMm, result.rayleighRangeMm)
    : [];
  // Если диаметр хотя бы в одной точке не конечный, не строим кривую.
  const chartData = profile.every(({ radius }) => Number.isFinite(radius * 2))
    ? profile
    : [];

  const values =
    result &&
    ([
      ["Диаметр луча в фокусе", result.focusDiameterMm, 3, "мм"],
      ["Диаметр пятна на поверхности линзы", result.lensDiameterMm, 1, "мм"],
      ["Средняя плотность мощности на линзе", result.lensPowerDensityWPerCm2, 3, "Вт/см²"],
      ["Полная длина перетяжки (2zR)", 2 * result.rayleighRangeMm, 3, "мм"],
      ["Диаметр луча на поверхности детали", result.surfaceDiameterMm, 3, "мм"],
      ["Расчётный диаметр луча на глубине корня", result.rootDiameterMm, 3, "мм"],
      ["Средняя плотность мощности на детали", result.surfacePowerDensityWPerCm2, 3, "Вт/см²"],
      ["Удельная энергия вдоль шва", result.specificEnergyJPerMm, 1, "Дж/мм"],
    ] as const);

  return (
    <>
      <section className="orbital-panel" aria-labelledby="optics-results-title">
        <h2 className="orbital-section-title" id="optics-results-title">
          Результаты
        </h2>
        {values ? (
          <dl className="orbital-metrics optics-metrics">
            {values.map(([label, value, precision, unit]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {value.toFixed(precision)} {unit}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p role="status">
            {input
              ? "Для таких значений невозможно получить конечный результат."
              : "Введите корректные значения, чтобы увидеть расчёт."}
          </p>
        )}
      </section>
      {result && (
        <div className="orbital-panel optics-chart">
          <BeamProfileChart data={chartData} />
        </div>
      )}
    </>
  );
}
