interface InputFieldsProps {
  waveLaser: number;
  diametrFiber: number;
  BPPparam: number;
  colimatorLens: number;
  focusLens: number;
  focus: number;
  powerLaser: number;
  speedLaser: number;
  metalThickness: number;
  handleChangeWaveLaser: () => void;
  handleChangeDiametrFiber: () => void;
  handleChangeBPPLaser: () => void;
  handleChangeCollimatorLens: () => void;
  handleChangeFocusLens: () => void;
  handleChangeFocus: () => void;
  handleChangePowerLaser: () => void;
  handleChangeSpeedWave: () => void;
  handleMetalThickness: () => void;
}

const InputFields = ({
  waveLaser,
  diametrFiber,
  BPPparam,
  colimatorLens,
  focusLens,
  focus,
  powerLaser,
  speedLaser,
  metalThickness,
  handleChangeWaveLaser,
  handleChangeDiametrFiber,
  handleChangeBPPLaser,
  handleChangeCollimatorLens,
  handleChangeFocusLens,
  handleChangeFocus,
  handleChangePowerLaser,
  handleChangeSpeedWave,
  handleMetalThickness,
}: InputFieldsProps) => {
  return (
    <>
      <label htmlFor="">
        {"Длина волны лазера: "}
        <input
          type="number"
          placeholder="Длина волны лазера"
          value={waveLaser}
          onChange={handleChangeWaveLaser}
        />
        {" мкм"}
      </label>
      <label htmlFor="">
        {"Диаметр волокна: "}
        <input
          type="number"
          placeholder="Диаметр волокна"
          value={diametrFiber}
          onChange={handleChangeDiametrFiber}
        />
        {" мкм"}
      </label>
      <label htmlFor="">
        {"BPP лазера:"}{" "}
        <input
          type="number"
          placeholder="BPP лазера"
          value={BPPparam}
          onChange={handleChangeBPPLaser}
        />
        {" мм * мрад"}
      </label>
      <label htmlFor="">
        {"Коллимирующая линза: "}
        <input
          type="number"
          placeholder="Коллимирующая линза"
          value={colimatorLens}
          onChange={handleChangeCollimatorLens}
        />
        {" мм"}
      </label>
      <label htmlFor="">
        {"Фокусирующая линза: "}
        <input
          type="number"
          placeholder="Фокусирующая линза"
          value={focusLens}
          onChange={handleChangeFocusLens}
        />
        {" мм"}
      </label>
      <label htmlFor="">
        {"Фокусное расстояние: "}
        <input
          type="number"
          placeholder="Фокусное расстояние"
          value={focus}
          onChange={handleChangeFocus}
        />
        {" мм"}
      </label>
      <label htmlFor="">
        {"Мощность лазераного луча: "}
        <input
          type="number"
          placeholder="Мощность лазераного луча"
          value={powerLaser}
          onChange={handleChangePowerLaser}
        />
        {" кВт"}
      </label>
      <label htmlFor="">
        {"Скорость сварки: "}
        <input
          type="number"
          placeholder="Скорость сварки"
          value={speedLaser}
          onChange={handleChangeSpeedWave}
        />
        {" мм/с"}
      </label>
      <label htmlFor="">
        {"Толщина металла: "}
        <input
          type="number"
          placeholder="Толщина металла"
          value={metalThickness}
          onChange={handleMetalThickness}
        />
        {" мм"}
      </label>
    </>
  );
};

export default InputFields;
