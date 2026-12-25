import { Navigate, Route, Routes, useMatch } from "react-router-dom";
import "./App.css";
import OrbitalWeldingPage from "./pages/OrbitalWeldingPage";
import OpticsModule from "./pages/OpticPage";
import { AppNavigation } from "./components/AppNavigation";
import { modules } from "./routes/modules";
import { Placeholder } from "./components/Placeholder";
import DKPKukaPage from "./pages/DKPKukaPage";
import SteelWeldabilityPage from "./pages/SteelWeldabilityPage";
import HomePage from "./pages/HomePage";

export default function App() {
  const isOptics = useMatch("/optics") !== null;
  const isOrbital = useMatch("/orbital-welding") !== null;
  const isKuka = useMatch("/kuka-positioner") !== null;
  const isSteel = useMatch("/steel-weldability") !== null;

  return (
    <div className="welding-shell">
      <AppNavigation />

      <main className="welding-main">
        <section hidden={!isOptics}>
          <OpticsModule />
        </section>

        <section hidden={!isOrbital}>
          <OrbitalWeldingPage />
        </section>

        <section hidden={!isKuka}>
          <DKPKukaPage />
        </section>

        <section hidden={!isSteel}>
          <SteelWeldabilityPage />
        </section>

        <Routes>
          <Route path="/" element={<HomePage />} />
          {modules
            .filter(({ path }) => path !== "/")
            .map(({ path, label }) => (
              <Route
                key={path}
                path={path}
                element={
                  path === "/optics" ||
                  path === "/orbital-welding" ||
                  path === "/kuka-positioner" ||
                  path === "/steel-weldability" ? null : (
                    <Placeholder title={label} />
                  )
                }
              />
            ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
