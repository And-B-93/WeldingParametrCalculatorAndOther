import { useState } from "react";
import InputFields from "../components/BeamProfile/InputFields";
import LaserCalculator from "../components/BeamProfile/LaserCalculator";
import {
  type OpticsField,
  type OpticsForm,
  parseOpticsForm,
} from "../forms/opticsForm";

const initialForm: OpticsForm = {
  fiberDiameterUm: "",
  bppMmMrad: "",
  collimatorFocalLengthMm: "",
  focusingFocalLengthMm: "",
  focusDepthMm: "",
  powerKw: "",
  speedMmPerSecond: "",
  thicknessMm: "",
};

function OpticsModule() {
  const [form, setForm] = useState(initialForm);
  const { input, errors } = parseOpticsForm(form);

  const handleChange = (field: OpticsField, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  return (
    <div className="orbital-module">
      <h1>Расчёт оптической системы</h1>
      <div className="orbital-layout">
        <InputFields form={form} errors={errors} onChange={handleChange} />
        <LaserCalculator input={input} />
      </div>
    </div>
  );
}

export default OpticsModule;
