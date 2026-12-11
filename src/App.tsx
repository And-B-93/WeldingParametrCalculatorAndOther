import { useState, useSyncExternalStore } from "react";
import "./App.css";
import InputFields from "./components/InputFields";
import LaserCalculator from "./components/LaserCalculator";
import OrbitalWelding from "./components/orbitalWelding/OrbitalWelding";
import {
  type OpticsField,
  type OpticsForm,
  parseOpticsForm,
} from "./utils/calculatorForlaserOptics";

const modules = [
  { path: "/", label: "Главная" },
  { path: "/optics", label: "Расчёт оптической системы" },
  { path: "/arc-welding", label: "Расчёт параметров дуговой сварки" },
  { path: "/orbital-welding", label: "Расчёт орбитальной сварки" },
] as const;

function subscribeToRoute(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getRoute() {
  return window.location.hash.slice(1);
}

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

function OpticsModule() {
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

export default function App() {
  const path = useSyncExternalStore(subscribeToRoute, getRoute);
  const active = modules.find((module) => module.path === path) ?? modules[0];
  const isOptics = active.path === "/optics";
  const isOrbital = active.path === "/orbital-welding";

  return (
    <>
      <header className="welding-header">
        <p className="welding-header__title">Калькуляторы сварки</p>
        <nav className="welding-nav" aria-label="Модули расчёта">
          {modules.map((module) => (
            <a
              key={module.path}
              href={"#" + module.path}
              aria-current={module.path === active.path ? "page" : undefined}
            >
              {module.label}
            </a>
          ))}
        </nav>
      </header>
      <main className="welding-main">
        <section hidden={!isOptics}>
          <OpticsModule />
        </section>
        <section hidden={!isOrbital}>
          <OrbitalWelding />
        </section>
        {!isOptics && !isOrbital && (
          <section className="welding-placeholder">
            {active.path !== "/" && <h1>{active.label}</h1>}
            <p>
              {active.path === "/"
                ? "Скоро тут появится описание"
                : "Модуль в стадии разработки"}
            </p>
          </section>
        )}
      </main>
    </>
  );
}
