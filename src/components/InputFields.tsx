interface InputFieldsProps {
  diametrFiber: number | undefined;
  BPPparam: number | undefined;
  colimatorLens: number | undefined;
  focusLens: number | undefined;
  focus: number | undefined;
  powerLaser: number | undefined;
  speedLaser: number | undefined;
  metalThickness: number | undefined;

  handleChangeDiametrFiber: (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  handleChangeBPPLaser: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleChangeCollimatorLens: (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  handleChangeFocusLens: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleChangeFocus: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleChangePowerLaser: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleChangeSpeedWave: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleMetalThickness: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputFields = ({
  diametrFiber,
  BPPparam,
  colimatorLens,
  focusLens,
  focus,
  powerLaser,
  speedLaser,
  metalThickness,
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
