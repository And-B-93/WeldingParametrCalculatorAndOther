import type {
  OpticsErrors,
  OpticsField,
  OpticsForm,
} from "../../forms/opticsForm";

interface InputFieldsProps {
  form: OpticsForm;
  errors: OpticsErrors;
  onChange: (field: OpticsField, value: string) => void;
}

const fields: {
  name: OpticsField;
  label: string;
  unit: string;
}[] = [
  { name: "fiberDiameterUm", label: "Диаметр волокна", unit: "мкм" },
  { name: "bppMmMrad", label: "BPP лазера", unit: "мм·мрад" },
  {
    name: "collimatorFocalLengthMm",
    label: "Фокусное расстояние коллиматора",
    unit: "мм",
  },
  {
    name: "focusingFocalLengthMm",
    label: "Фокусное расстояние фокусирующей линзы",
    unit: "мм",
  },
  {
    name: "focusDepthMm",
    label: "Положение фокуса (+ над поверхностью, − под ней)",
    unit: "мм",
  },
  { name: "powerKw", label: "Мощность лазерного луча", unit: "кВт" },
  { name: "speedMmPerSecond", label: "Скорость сварки", unit: "мм/с" },
  { name: "thicknessMm", label: "Толщина металла", unit: "мм" },
];

export default function InputFields({
  form,
  errors,
  onChange,
}: InputFieldsProps) {
  return (
    <fieldset className="orbital-panel orbital-inputs">
      <legend className="orbital-section-title">Входные параметры</legend>
      {fields.map(({ name, label, unit }) => {
        const error = form[name].trim() === "" ? undefined : errors[name];
        const unitId = name + "-unit";
        const errorId = name + "-error";
        return (
          <div className="orbital-field" key={name}>
            <label htmlFor={name}>{label}</label>
            <div className="orbital-input-row">
              <input
                id={name}
                type="text"
                inputMode="decimal"
                value={form[name]}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? unitId + " " + errorId : unitId}
                onChange={(event) => onChange(name, event.currentTarget.value)}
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
  );
}
