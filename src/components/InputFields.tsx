import type { OpticsErrors, OpticsField, OpticsForm } from "../utils/calculatorForlaserOptics";

interface InputFieldsProps {
  form: OpticsForm;
  errors: OpticsErrors;
  onChange: (field: OpticsField, value: string) => void;
}

const fields: { name: OpticsField; label: string; unit: string; min?: number }[] = [
  { name: "fiberDiameterUm", label: "Диаметр волокна", unit: "мкм", min: 0 },
  { name: "bppMmMrad", label: "BPP лазера", unit: "мм·мрад", min: 0 },
  { name: "collimatorFocalLengthMm", label: "Фокусное расстояние коллиматора", unit: "мм", min: 0 },
  { name: "focusingFocalLengthMm", label: "Фокусное расстояние фокусирующей линзы", unit: "мм", min: 0 },
  { name: "focusDepthMm", label: "Положение фокуса относительно поверхности (плюс в глубину)", unit: "мм" },
  { name: "powerKw", label: "Мощность лазерного луча", unit: "кВт", min: 0 },
  { name: "speedMmPerSecond", label: "Скорость сварки", unit: "мм/с", min: 0 },
  { name: "thicknessMm", label: "Толщина металла", unit: "мм", min: 0 },
];

export default function InputFields({ form, errors, onChange }: InputFieldsProps) {
  return (
    <fieldset style={{ display: "grid", gap: "0.5rem", textAlign: "left" }}>
      <legend>Входные параметры</legend>
      {fields.map(({ name, label, unit, min }) => {
        const error = errors[name];
        return (
          <div key={name}>
            <label htmlFor={name}>
              {label} ({unit}):{" "}
              <input
                id={name}
                type="number"
                min={min}
                step="any"
                value={form[name]}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? name + "-error" : undefined}
                onChange={(event) => onChange(name, event.currentTarget.value)}
              />
            </label>
            {error && <small id={name + "-error"}> {error}</small>}
          </div>
        );
      })}
    </fieldset>
  );
}
