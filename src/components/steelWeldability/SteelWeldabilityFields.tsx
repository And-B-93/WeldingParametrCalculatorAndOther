import {
  steelFields,
  type SteelElement,
  type SteelForm,
} from "../../forms/steelWeldabilityForm";

interface SteelWeldabilityFieldsProps {
  form: SteelForm;
  errors: Partial<SteelForm>;
  totalError: string;
  onChange: (element: SteelElement, value: string) => void;
}

export default function SteelWeldabilityFields({
  form,
  errors,
  totalError,
  onChange,
}: SteelWeldabilityFieldsProps) {
  return (
    <form
      className="orbital-panel"
      onSubmit={(event) => event.preventDefault()}
      aria-labelledby="steel-form-title"
    >
      <h2 className="orbital-section-title" id="steel-form-title">
        Химический состав
      </h2>
      <p className="orbital-caption" id="steel-form-help">
        Введи массовые доли в процентах.
      </p>

      <div className="steel-fields">
        {steelFields.map(({ element, label }) => {
          const id = "steel-" + element;
          const error =
            form[element].trim() === "" ? undefined : errors[element];

          return (
            <div className="orbital-field" key={element}>
              <label htmlFor={id}>
                <strong>{element}</strong> {label}
              </label>
              <div className="orbital-input-row">
                <input
                  id={id}
                  name={element}
                  inputMode="decimal"
                  autoComplete="off"
                  value={form[element]}
                  onChange={(event) => onChange(element, event.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? id + "-error" : "steel-form-help"}
                />
                <span aria-hidden="true">%</span>
              </div>
              {error && (
                <small className="orbital-error" id={id + "-error"}>
                  {error}
                </small>
              )}
            </div>
          );
        })}
      </div>

      {totalError && (
        <p className="orbital-error" role="alert">
          {totalError}
        </p>
      )}
    </form>
  );
}
