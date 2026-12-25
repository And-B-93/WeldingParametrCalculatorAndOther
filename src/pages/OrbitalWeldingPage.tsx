import { useState } from "react";
import OrbitalWeldingFields from "../components/orbitalWelding/OrbitalWeldingFields";
import OrbitalWeldingCalculator from "../components/orbitalWelding/OrbitalWeldingCalculator";
import {
  parseOrbitalWeldingForm,
  type OrbitalField,
  type OrbitalForm,
} from "../forms/orbitalWeldingForm";
import "../components/orbitalWelding/orbitalWelding.css";

const initialOrbitalForm: OrbitalForm = {
  speedMPerMin: "",
  diameterMm: "",
  programStartDeg: "",
  laserOnDeg: "",
  programEndDeg: "",
  riseMs: "",
  fallMs: "",
  wireStartDelayMs: "",
  wireEndLeadMs: "",
};

export default function OrbitalWeldingPage() {
  const [form, setForm] = useState(initialOrbitalForm);
  const { input, errors } = parseOrbitalWeldingForm(form);

  function handleChange(field: OrbitalField, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  return (
    <div className="orbital-module">
      <h1>Расчёт орбитальной сварки</h1>
      <div className="orbital-layout">
        <OrbitalWeldingFields
          form={form}
          errors={errors}
          onChange={handleChange}
        />
        <OrbitalWeldingCalculator input={input} />
      </div>
    </div>
  );
}
