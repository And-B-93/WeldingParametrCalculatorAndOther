import { useState } from "react";
import {
  buildOrbitalPlot,
  calculateOrbitalWelding,
  orbitalDefaults,
  type OrbitalInput,
} from "../../utils/calculatorForOrbitalWelding";
import OrbitalWeldingChart from "./OrbitalWeldingChart";
import "./orbitalWelding.css";

const fields = [
  { key: "speedMPerMin", label: "Скорость сварки", unit: "м/мин" },
  { key: "diameterMm", label: "Диаметр трубы", unit: "мм" },
  { key: "programStartDeg", label: "Исходная точка программы", unit: "°" },
  { key: "laserOnDeg", label: "Точка включения лазера", unit: "°" },
  { key: "programEndDeg", label: "Конечная точка программы", unit: "°" },
  { key: "riseMs", label: "Время нарастания мощности", unit: "мс" },
  { key: "fallMs", label: "Время спада мощности", unit: "мс" },
  { key: "wireStartDelayMs", label: "Задержка подачи проволоки в начале", unit: "мс" },
  { key: "wireEndLeadMs", label: "Упреждение оттяжки проволоки в конце", unit: "мс" },
] as const;

type Field = keyof OrbitalInput;
type Form = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
const initialForm = Object.fromEntries(fields.map(({ key }) => [key, String(orbitalDefaults[key])])) as Form;

function parseForm(form: Form) {
  const errors: Errors = {};
  const input = Object.fromEntries(fields.map(({ key }) => {
    const raw = form[key].trim().replace(",", ".");
    const value = Number(raw);
    if (!raw) errors[key] = "Заполните поле.";
    else if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) || !Number.isFinite(value)) errors[key] = "Введите число.";
    return [key, value];
  })) as unknown as OrbitalInput;

  const ensure = (key: Field, invalid: boolean, message: string) => {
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

const number = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 3 });
const degrees = (value: number) => number.format(value) + "°";
const mm = (value: number) => number.format(value) + " мм";

export default function OrbitalWelding() {
  const [form, setForm] = useState(initialForm);
  const { input, errors } = parseForm(form);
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
    <div className="orbital-module">
      <h1>Расчёт орбитальной сварки</h1>
      <p className="orbital-intro">Углы программы, длины участков и замок на рабочей мощности.</p>
      <div className="orbital-layout">
        <fieldset className="orbital-panel orbital-inputs">
          <legend className="orbital-section-title">Входные параметры</legend>
          {fields.map(({ key, label, unit }) => (
            <div className="orbital-field" key={key}>
              <label htmlFor={"orbital-" + key}>{label}</label>
              <div className="orbital-input-row">
                <input
                  id={"orbital-" + key}
                  type="text"
                  inputMode="decimal"
                  value={form[key]}
                  aria-invalid={Boolean(errors[key])}
                  aria-describedby={"orbital-unit-" + key + (errors[key] ? " orbital-error-" + key : "")}
                  onChange={(event) => setForm((previous) => ({ ...previous, [key]: event.target.value }))}
                />
                <span id={"orbital-unit-" + key}>{unit}</span>
              </div>
              {errors[key] && <small className="orbital-error" id={"orbital-error-" + key}>{errors[key]}</small>}
            </div>
          ))}
          <button type="button" className="orbital-reset" onClick={() => setForm(initialForm)}>Сбросить параметры</button>
        </fieldset>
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
      </div>
    </div>
  );
}
