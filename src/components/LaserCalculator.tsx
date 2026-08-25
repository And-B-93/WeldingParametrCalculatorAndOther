interface LaserPapmetrsProps {
  diametrFiber: number | undefined;
  colimatorLens: number | undefined;
  focusLens: number | undefined;
  BPPparam: number | undefined;
  focus: number | undefined;
  powerLaser: number | undefined;
  speedLaser: number | undefined;
  metalThickness: number | undefined;
}

const LaserCalculator = ({
  diametrFiber,
  colimatorLens,
  focusLens,
  BPPparam,
  focus,
  powerLaser,
  speedLaser,
  metalThickness,
}: LaserPapmetrsProps) => {
  const diametrLaserInFocus =
    diametrFiber! * (focusLens! / colimatorLens!) * (1 / 10) ** 3;
  const diametrRayOnlens = (4 * BPPparam! * colimatorLens!) / diametrFiber!;
  const dencityPowerOnLens =
    (4 * powerLaser! * 1000) / (3.14 * diametrRayOnlens! ** 2);
  const stretchingLength = (500 * diametrLaserInFocus! ** 2) / BPPparam!;
  const diametrRayInSurface =
    diametrLaserInFocus! *
    Math.sqrt(1 + (focus! / (stretchingLength! / 2)) ** 2);
  const diametrLaserInRoot =
    diametrLaserInFocus! *
    Math.sqrt(1 + ((metalThickness! - focus!) / (stretchingLength! / 2)) ** 2);
  const dencityPowerOnSurface =
    ((4 * powerLaser!) / (3.14 * diametrRayInSurface! ** 2)) * 100;

  const specificEnergy = (powerLaser! * 1000) / speedLaser!;

  return (
    <>
      <div>
        Диаметр лазера в фокусе:{" "}
        {diametrLaserInFocus
          ? `${diametrLaserInFocus.toFixed(1)} мм`
          : "введите данные"}
      </div>
      <hr />
      <div>
        Диаметр пятна на поверхности линзы:{" "}
        {diametrRayOnlens
          ? `${diametrRayOnlens.toFixed(1)} мм`
          : "введите данные"}
      </div>
      <hr />
      <div>
        Плотность мощности на поверхности линзы:{" "}
        {dencityPowerOnLens
          ? `${dencityPowerOnLens.toFixed(2)} Вт/см2`
          : "введите данные"}
      </div>
      <hr />
      <div>
        Длина перетяжки:{" "}
        {stretchingLength
          ? `${stretchingLength.toFixed(1)} мм`
          : "введите данные"}
      </div>
      <hr />
      <div>
        Диаметр лазера в расфокусе:{" "}
        {diametrRayInSurface
          ? `${diametrRayInSurface.toFixed(3)} мм`
          : "введите данные"}
      </div>
      <hr />
      <div>
        Диаметр лазера в корне шва:{" "}
        {diametrLaserInRoot
          ? `${diametrLaserInRoot.toFixed(3)} мм`
          : "введите данные"}
      </div>
      <hr />
      <div>
        Плотность мощности на поверхности образца:{" "}
        {dencityPowerOnSurface
          ? `${dencityPowerOnSurface.toFixed(2)} Вт/см2`
          : "введите данные"}
      </div>
      <hr />
      <div>
        Удельная энергия вдоль шва:{" "}
        {specificEnergy
          ? `${specificEnergy.toFixed(2)} Дж/мм`
          : "введите данные"}
      </div>
    </>
  );
};

export default LaserCalculator;
