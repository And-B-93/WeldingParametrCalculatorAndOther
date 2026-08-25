import { useState } from "react";

import "./App.css";
import InputFields from "./components/InputFields";
import LaserCalculator from "./components/LaserCalculator";

function App() {
  const [waveLaser, setWavelaser] = useState<number>(1.07);
  const [diametrFiber, setDiametrFiber] = useState<number>(100);
  const [BPPparam, setBPPparam] = useState<number>(3.1);
  const [colimatorLens, setColimatorLens] = useState<number>(120);
  const [focusLens, setFocuslens] = useState<number>(420);
  const [focus, setFocus] = useState<number>(30);
  const [powerLaser, setPowerLaser] = useState<number>(10);
  const [speedLaser, setSpeedLaser] = useState<number>(100);
  const [metalThickness, setMetallThickness] = useState<number>(10);

  const handleChangeWaveLaser = (event) => {
    setWavelaser(Number(event.target.value));
  };

  const handleChangeDiametrFiber = (event) => {
    setDiametrFiber(Number(event.target.value));
  };

  const handleChangeBPPLaser = (event) => {
    setBPPparam(Number(event.target.value));
  };

  const handleChangeCollimatorLens = (event) => {
    setColimatorLens(Number(event.target.value));
  };

  const handleChangeFocusLens = (event) => {
    setFocuslens(Number(event.target.value));
  };

  const handleChangeFocus = (event) => {
    setFocus(Number(event.target.value));
  };

  const handleChangePowerLaser = (event) => {
    setPowerLaser(Number(event.target.value));
  };

  const handleChangeSpeedWave = (event) => {
    setSpeedLaser(Number(event.target.value));
  };

  const handleMetalThickness = (event) => {
    setMetallThickness(Number(event.target.value));
  };

  return (
    <>
      <h1>Расчет оптической системы</h1>
      <InputFields
        waveLaser={waveLaser}
        diametrFiber={diametrFiber}
        BPPparam={BPPparam}
        colimatorLens={colimatorLens}
        focusLens={focusLens}
        focus={focus}
        powerLaser={powerLaser}
        speedLaser={speedLaser}
        handleChangeWaveLaser={handleChangeWaveLaser}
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
        waveLaser={waveLaser}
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
