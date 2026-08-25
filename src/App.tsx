import { useState } from "react";

import "./App.css";
import InputFields from "./components/InputFields";
import LaserCalculator from "./components/LaserCalculator";

function App() {
  const [diametrFiber, setDiametrFiber] = useState<number>();
  const [BPPparam, setBPPparam] = useState<number>();
  const [colimatorLens, setColimatorLens] = useState<number>();
  const [focusLens, setFocuslens] = useState<number>();
  const [focus, setFocus] = useState<number>();
  const [powerLaser, setPowerLaser] = useState<number>();
  const [speedLaser, setSpeedLaser] = useState<number>();
  const [metalThickness, setMetallThickness] = useState<number>();

  const handleChangeDiametrFiber = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setDiametrFiber(Number(event.target.value));
  };

  const handleChangeBPPLaser = (event: React.ChangeEvent<HTMLInputElement>) => {
    setBPPparam(Number(event.target.value));
  };

  const handleChangeCollimatorLens = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setColimatorLens(Number(event.target.value));
  };

  const handleChangeFocusLens = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setFocuslens(Number(event.target.value));
  };

  const handleChangeFocus = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFocus(Number(event.target.value));
  };

  const handleChangePowerLaser = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setPowerLaser(Number(event.target.value));
  };

  const handleChangeSpeedWave = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setSpeedLaser(Number(event.target.value));
  };

  const handleMetalThickness = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMetallThickness(Number(event.target.value));
  };

  return (
    <>
      <h1>Расчет оптической системы</h1>
      <InputFields
        diametrFiber={diametrFiber}
        BPPparam={BPPparam}
        colimatorLens={colimatorLens}
        focusLens={focusLens}
        focus={focus}
        powerLaser={powerLaser}
        speedLaser={speedLaser}
        metalThickness={metalThickness}
        handleChangeDiametrFiber={handleChangeDiametrFiber}
        handleChangeBPPLaser={handleChangeBPPLaser}
        handleChangeCollimatorLens={handleChangeCollimatorLens}
        handleChangeFocusLens={handleChangeFocusLens}
        handleChangeFocus={handleChangeFocus}
        handleChangePowerLaser={handleChangePowerLaser}
        handleChangeSpeedWave={handleChangeSpeedWave}
        handleMetalThickness={handleMetalThickness}
      />
      <hr />
      <LaserCalculator
        diametrFiber={diametrFiber}
        BPPparam={BPPparam}
        colimatorLens={colimatorLens}
        focusLens={focusLens}
        focus={focus}
        powerLaser={powerLaser}
        speedLaser={speedLaser}
        metalThickness={metalThickness}
      />
    </>
  );
}

export default App;
