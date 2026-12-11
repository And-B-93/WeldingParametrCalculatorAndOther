import { useState } from "react";
import "./App.css";
import InputFields from "./components/InputFields";
import LaserCalculator from "./components/LaserCalculator";
import {
  type OpticsField,
  type OpticsForm,
  parseOpticsForm,
} from "./utils/calculatorForlaserOptics";

const initialForm: OpticsForm = {
  fiberDiameterUm: "100",
  bppMmMrad: "3.5",
  collimatorFocalLengthMm: "120",
  focusingFocalLengthMm: "420",
  focusDepthMm: "30",
  powerKw: "10",
  speedMmPerSecond: "100",
  thicknessMm: "5",
};

function App() {
  const [form, setForm] = useState(initialForm);
  const { input, errors } = parseOpticsForm(form);

  const handleChange = (field: OpticsField, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  return (
    <>
      <h1>Расчёт оптической системы</h1>
      <InputFields form={form} errors={errors} onChange={handleChange} />
      <hr />
      {input ? (
        <LaserCalculator input={input} />
      ) : (
        <p role="status">Введите корректные значения, чтобы увидеть расчёт.</p>
      )}
    </>
  );
}

export default App;
