import { buildOrbitalPlot, calculateOrbitalWelding, type OrbitalInput } from "../../utils/formulasForOrbitalWelding";
import OrbitalWeldingChart from "./OrbitalWeldingChart";

const number = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 3 });
const degrees = (value: number) => number.format(value) + "°";
const mm = (value: number) => number.format(value) + " мм";

export default function OrbitalWeldingCalculator({ input }: { input: OrbitalInput | null }) {
  const calculated = input && calculateOrbitalWelding(input);
  const result = calculated && Object.values(calculated).every(Number.isFinite) ? calculated : null;
  const plot = input && result ? buildOrbitalPlot(input, result) : null;
  const isPlotValid = plot && [...plot.wire, ...plot.movement].every(({ x, y }) => Number.isFinite(x) && Number.isFinite(y));
  const phases = result && [
    ["Нарастание", result.riseStartDeg, result.riseEndDeg, result.riseLengthMm],
    ["Рабочая мощность", result.workStartDeg, result.workEndDeg, result.workLengthMm],
    ["Спад", result.fallStartDeg, result.fallEndDeg, result.fallLengthMm],
  ] as const;

  return (
    <section className="orbital-panel orbital-results" aria-labelledby="orbital-results-title">
      <h2 className="orbital-section-title" id="orbital-results-title">Результаты</h2>
      {result && phases ? (
        <>
          <table className="orbital-table">
            <thead><tr><th scope="col">Участок</th><th scope="col">Начало</th><th scope="col">Конец</th><th scope="col">Длина</th></tr></thead>
            <tbody>{phases.map(([label, start, end, length]) => (
              <tr key={label}><th scope="row">{label}</th><td>{degrees(start)}</td><td>{degrees(end)}</td><td>{mm(length)}</td></tr>
            ))}</tbody>
          </table>
          <dl className="orbital-metrics">
            <div><dt>Замок на рабочей мощности</dt><dd>{mm(result.workOverlapMm)}</dd></div>
            <div><dt>Длина на 1°</dt><dd>{mm(result.mmPerDegree)}</dd></div>
          </dl>
          {result.workLengthMm < 0 ? (
            <p className="orbital-error" role="status">Нарастание и спад пересекаются: участка рабочей мощности нет.</p>
          ) : result.workOverlapMm < 0 && (
            <p className="orbital-caption" role="status">Участок рабочей мощности не перекрывает полный оборот.</p>
          )}
          {plot && isPlotValid ? (
            <>
              <OrbitalWeldingChart plot={plot} />
              <p className="orbital-caption">Подача проволоки: {degrees(plot.wireStartDeg)} → {degrees(plot.wireEndDeg)}.</p>
              {plot.wireStartDeg > plot.wireEndDeg && <p className="orbital-error" role="status">Оттяжка проволоки начинается раньше подачи.</p>}
            </>
          ) : <p className="orbital-error" role="status">Для этих данных не удалось построить диаграмму.</p>}
        </>
      ) : (
        <p role="status">{input ? "При этих значениях результат вне диапазона." : "Введите корректные значения, чтобы увидеть расчёт."}</p>
      )}
    </section>
  );
}
