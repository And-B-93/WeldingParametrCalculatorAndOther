import { useState } from "react";
import SteelWeldabilityFields from "../components/steelWeldability/SteelWeldabilityFields";
import SteelWeldabilityCalculator from "../components/steelWeldability/SteelWeldabilityCalculator";
import {
  emptySteelForm,
  validateSteelForm,
  type SteelElement,
  type SteelForm,
} from "../forms/steelWeldabilityForm";
import "../components/orbitalWelding/orbitalWelding.css";
import "./SteelWeldabilityPage.css";

export default function SteelWeldabilityPage() {
  const [form, setForm] = useState<SteelForm>(emptySteelForm);
  const { composition, errors, totalError } = validateSteelForm(form);

  function changeField(element: SteelElement, value: string) {
    setForm({ ...form, [element]: value });
  }

  return (
    <div className="orbital-module steel-page">
      <h1>Свариваемость стали</h1>
      <p className="orbital-intro">Один химический состав для всех расчётов.</p>

      <div className="orbital-layout steel-layout">
        <SteelWeldabilityFields
          form={form}
          errors={errors}
          totalError={totalError}
          onChange={changeField}
        />
        <SteelWeldabilityCalculator composition={composition} />
      </div>
    </div>
  );
}
