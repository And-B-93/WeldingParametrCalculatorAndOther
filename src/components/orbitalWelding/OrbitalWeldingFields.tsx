import type {
  OrbitalErrors,
  OrbitalField,
  OrbitalForm,
} from "../../forms/orbitalWeldingForm";

interface OrbitalWeldingFieldsProps {
  form: OrbitalForm;
  errors: OrbitalErrors;
  onChange: (field: OrbitalField, value: string) => void;
}

const fields: { name: OrbitalField; label: string; unit: string }[] = [
  { name: "speedMPerMin", label: "Скорость сварки", unit: "м/мин" },
  { name: "diameterMm", label: "Диаметр трубы", unit: "мм" },
  { name: "programStartDeg", label: "Исходная точка программы", unit: "°" },
  { name: "laserOnDeg", label: "Точка включения лазера", unit: "°" },
  { name: "programEndDeg", label: "Конечная точка программы", unit: "°" },
  { name: "riseMs", label: "Время нарастания мощности", unit: "мс" },
  { name: "fallMs", label: "Время спада мощности", unit: "мс" },
  {
    name: "wireStartDelayMs",
    label: "Задержка подачи проволоки в начале",
    unit: "мс",
  },
  {
    name: "wireEndLeadMs",
    label: "Упреждение оттяжки проволоки в конце",
    unit: "мс",
  },
];

export default function OrbitalWeldingFields({
  form,
  errors,
  onChange,
}: OrbitalWeldingFieldsProps) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <fieldset className="orbital-panel orbital-inputs">
        <legend className="orbital-section-title">Входные параметры</legend>
        {fields.map(({ name, label, unit }) => {
          const error = form[name].trim() === "" ? undefined : errors[name];
          const id = "orbital-" + name;
          const unitId = id + "-unit";
          const errorId = id + "-error";
          return (
            <div className="orbital-field" key={name}>
              <label htmlFor={id}>{label}</label>
              <div className="orbital-input-row">
                <input
                  id={id}
                  type="text"
                  inputMode="decimal"
                  value={form[name]}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? unitId + " " + errorId : unitId}
                  onChange={(event) =>
                    onChange(name, event.currentTarget.value)
                  }
                />
                <span id={unitId}>{unit}</span>
              </div>
              {error && (
                <small className="orbital-error" id={errorId}>
                  {error}
                </small>
              )}
            </div>
          );
        })}
      </fieldset>
    </form>
  );
}
