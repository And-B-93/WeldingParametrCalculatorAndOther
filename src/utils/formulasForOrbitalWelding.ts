export interface OrbitalInput {
  speedMPerMin: number;
  diameterMm: number;
  programStartDeg: number;
  laserOnDeg: number;
  programEndDeg: number;
  riseMs: number;
  fallMs: number;
  wireStartDelayMs: number;
  wireEndLeadMs: number;
}

export function calculateOrbitalWelding(input: OrbitalInput) {
  // Длина окружности трубы в миллиметрах.
  const circumferenceMm = Math.PI * input.diameterMm;
  // Сколько миллиметров шва приходится на один градус поворота.
  const mmPerDegree = circumferenceMm / 360;
  // Перевод скорости сварки из м/мин в мм/с.
  const speedMmPerSecond = (input.speedMPerMin * 1000) / 60;
  // Угол поворота за заданное время в миллисекундах.
  const degreesInTime = (ms: number) =>
    (360 * speedMmPerSecond * (ms * 0.001)) / circumferenceMm;
  // Длина дуги в миллиметрах для заданного угла поворота.
  const arcLength = (degrees: number) => (circumferenceMm * degrees) / 360;

  const riseStartDeg = input.laserOnDeg;
  // Угол окончания нарастания мощности: начало плюс поворот за время нарастания.
  const riseEndDeg = riseStartDeg + degreesInTime(input.riseMs);
  const workStartDeg = riseEndDeg;
  const fallEndDeg = input.programEndDeg;
  // Угол начала спада мощности: конец программы минус поворот за время спада.
  const fallStartDeg = fallEndDeg - degreesInTime(input.fallMs);
  const workEndDeg = fallStartDeg;
  // Угол, пройденный на рабочей мощности, без нарастания и спада.
  const workSpan = workEndDeg - workStartDeg;

  return {
    riseStartDeg,
    riseEndDeg,
    workStartDeg,
    workEndDeg,
    fallStartDeg,
    fallEndDeg,
    // Длина участка нарастания мощности.
    riseLengthMm: arcLength(riseEndDeg - riseStartDeg),
    // Длина участка на рабочей мощности.
    workLengthMm: arcLength(workSpan),
    // Длина участка спада мощности.
    fallLengthMm: arcLength(fallEndDeg - fallStartDeg),
    // Длина перекрытия сверх полного оборота; отрицательное значение означает недоход.
    workOverlapMm: arcLength(workSpan - 360),
    mmPerDegree,
  };
}

export type OrbitalResult = ReturnType<typeof calculateOrbitalWelding>;
type Point = { x: number; y: number };
const toPlotPoint = (radius: number, degrees: number): Point => {
  // Перевод угла в радианы со сменой направления отсчёта для схемы.
  const radians = (-degrees * Math.PI) / 180;
  // Координаты точки на схеме по радиусу и углу: x через косинус, y через синус.
  return { x: radius * Math.cos(radians), y: radius * Math.sin(radians) };
};

// Радиусы линий на схеме условные, не в миллиметрах.
export function buildOrbitalPlot(input: OrbitalInput, result: OrbitalResult) {
  const count = 400;
  // Полный угол перемещения от начала до конца программы.
  const programSpan = input.programEndDeg - input.programStartDeg;
  // Для углов подачи и оттяжки проволоки сохранена формула Excel (X27/X28): в знаменателе угловая координата Лист1!B3, а не диаметр трубы.
  // Знаменатель для пересчёта времени подачи и оттяжки проволоки в угол на схеме.
  const wireAngleDenominator = Math.PI * ((3 * programSpan) / count + input.programStartDeg + 270);
  // Перевод скорости сварки из м/мин в мм/с для расчёта углов проволоки.
  const speedMmPerSecond = (input.speedMPerMin * 1000) / 60;
  // Угол на схеме, соответствующий заданному времени задержки или упреждения.
  const wireDegrees = (ms: number) =>
    (360 * (ms * 0.001) * speedMmPerSecond) / wireAngleDenominator;
  // Угол начала подачи: включение лазера плюс поворот за время задержки.
  const wireStartDeg = input.laserOnDeg + wireDegrees(input.wireStartDelayMs);
  // Угол окончания подачи: конец программы минус поворот за время упреждения.
  const wireEndDeg = input.programEndDeg - wireDegrees(input.wireEndLeadMs);

  const points = (startDeg: number, endDeg: number, radius: (i: number) => number) =>
    Array.from({ length: count }, (_, i) =>
      // Угол очередной точки вдоль участка с поправкой на ориентацию схемы.
      toPlotPoint(radius(i), startDeg + 270 + ((i + 2) * (endDeg - startDeg)) / count),
    );
  // Точки всей траектории; радиус линии на схеме растёт с номером точки.
  const movement = points(input.programStartDeg, input.programEndDeg, (i) => 2001 + i);
  // Точки участка нарастания мощности на постоянном радиусе.
  const rise = points(result.riseStartDeg, result.riseEndDeg, () => 3441);
  // Точки участка рабочей мощности с постепенно растущим радиусом.
  const work = points(result.workStartDeg, result.workEndDeg, (i) => 3441 + i);
  // Точки участка спада мощности на постоянном радиусе.
  const fall = points(result.fallStartDeg, result.fallEndDeg, () => 3840);
  // Точки участка подачи проволоки с постепенно растущим радиусом.
  const wire = points(wireStartDeg, wireEndDeg, (i) => 2721 + i);
  // Линия начала: от центра в направлении первой точки траектории, с удлинением в 1,95 раза.
  const start = [{ x: 0, y: 0 }, { x: movement[0].x * 1.95, y: movement[0].y * 1.95 }];
  // Линия конца: от центра до последней точки спада мощности.
  const end = [{ x: 0, y: 0 }, fall[count - 1]];

  return { movement, rise, work, fall, wire, start, end, wireStartDeg, wireEndDeg };
}
