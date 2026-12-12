import { useRef, useState, useSyncExternalStore } from "react";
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
  { path: "/", label: "Главная", icon: "home" },
  { path: "/steel-weldability", label: "Свариваемость стали", icon: "steel" },
  { path: "/optics", label: "Оптика", icon: "optics" },
  { path: "/wobbler-motion", label: "Движение wobbler", icon: "wobbler" },
  { path: "/orbital-welding", label: "Орбитальная сварка", icon: "orbital" },
  { path: "/kuka-positioner", label: "Позиционер KUKA", icon: "kuka" },
  { path: "/arc-welding", label: "Дуговая сварка", icon: "arc" },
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
    <div className="orbital-module">
      <h1>Расчёт оптической системы</h1>
      <div className="orbital-layout">
        <InputFields form={form} errors={errors} onChange={handleChange} />
        <LaserCalculator input={input} />
      </div>
    </div>
  );
}

export default function App() {
  const path = useSyncExternalStore(subscribeToRoute, getRoute);
  const active = modules.find((module) => module.path === path) ?? modules[0];
  const isOptics = active.path === "/optics";
  const isOrbital = active.path === "/orbital-welding";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    if (!menuOpen) return;
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return (
    <div className="welding-shell">
      <header className="welding-header">
        <p className="welding-header__title">
          Расчеты сварочных процессов и оборудования
        </p>
        <button
          type="button"
          className="welding-menu-toggle"
          ref={menuButton}
          aria-expanded={menuOpen}
          aria-controls="welding-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Меню
        </button>
      </header>
      <nav
        id="welding-nav"
        className="welding-nav"
        data-open={menuOpen}
        aria-label="Модули расчёта"
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenu();
        }}
      >
        {modules.map((module) => (
          <a
            key={module.path}
            href={"#" + module.path}
            aria-label={module.label}
            aria-current={module.path === active.path ? "page" : undefined}
            onClick={closeMenu}
          >
            <span
              className="welding-nav__icon"
              data-icon={module.icon}
              aria-hidden="true"
            />
            <span className="welding-nav__label">{module.label}</span>
          </a>
        ))}
      </nav>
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
    </div>
  );
}
