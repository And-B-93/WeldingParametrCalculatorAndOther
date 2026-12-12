import type {
  OpticsErrors,
  OpticsField,
  OpticsForm,
} from "../utils/calculatorForlaserOptics";

interface InputFieldsProps {
  form: OpticsForm;
  errors: OpticsErrors;
  onChange: (field: OpticsField, value: string) => void;
}

const fields: {
  name: OpticsField;
  label: string;
  unit: string;
  min?: number;
}[] = [
  { name: "fiberDiameterUm", label: "Диаметр волокна", unit: "мкм", min: 0 },
  { name: "bppMmMrad", label: "BPP лазера", unit: "мм·мрад", min: 0 },
  {
    name: "collimatorFocalLengthMm",
    label: "Фокусное расстояние коллиматора",
    unit: "мм",
    min: 0,
  },
  {
    name: "focusingFocalLengthMm",
    label: "Фокусное расстояние фокусирующей линзы",
    unit: "мм",
    min: 0,
  },
  {
    name: "focusDepthMm",
    label: "Положение фокуса (+ над поверхностью, − под ней)",
    unit: "мм",
  },
  { name: "powerKw", label: "Мощность лазерного луча", unit: "кВт", min: 0 },
  { name: "speedMmPerSecond", label: "Скорость сварки", unit: "мм/с", min: 0 },
  { name: "thicknessMm", label: "Толщина металла", unit: "мм", min: 0 },
];

export default function InputFields({
  form,
  errors,
  onChange,
}: InputFieldsProps) {
  return (
    <fieldset className="orbital-panel orbital-inputs">
      <legend className="orbital-section-title">Входные параметры</legend>
      {fields.map(({ name, label, unit, min }) => {
        const error = errors[name];
        const unitId = name + "-unit";
        const errorId = name + "-error";
        return (
          <div className="orbital-field" key={name}>
            <label htmlFor={name}>{label}</label>
            <div className="orbital-input-row">
              <input
                id={name}
                type="number"
                inputMode="decimal"
                min={min}
                step="any"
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
