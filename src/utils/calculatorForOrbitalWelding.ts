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

export const orbitalDefaults: OrbitalInput = {
  speedMPerMin: 0.7,
  diameterMm: 245,
  programStartDeg: 10,
  laserOnDeg: 15,
  programEndDeg: 400,
  riseMs: 2500,
  fallMs: 2000,
  wireStartDelayMs: 1000,
  wireEndLeadMs: 2000,
};

export function calculateOrbitalWelding(input: OrbitalInput) {
  const circumferenceMm = Math.PI * input.diameterMm;
  const mmPerDegree = circumferenceMm / 360;
  const speedMmPerSecond = (input.speedMPerMin * 1000) / 60;
  const degreesInTime = (ms: number) =>
    (360 * speedMmPerSecond * (ms * 0.001)) / circumferenceMm;
  const arcLength = (degrees: number) => (circumferenceMm * degrees) / 360;

  const riseStartDeg = input.laserOnDeg;
  const riseEndDeg = riseStartDeg + degreesInTime(input.riseMs);
  const workStartDeg = riseEndDeg;
  const fallEndDeg = input.programEndDeg;
  const fallStartDeg = fallEndDeg - degreesInTime(input.fallMs);
  const workEndDeg = fallStartDeg;
  const workSpan = workEndDeg - workStartDeg;

  return {
    riseStartDeg,
    riseEndDeg,
    workStartDeg,
    workEndDeg,
    fallStartDeg,
    fallEndDeg,
    riseLengthMm: arcLength(riseEndDeg - riseStartDeg),
    workLengthMm: arcLength(workSpan),
    fallLengthMm: arcLength(fallEndDeg - fallStartDeg),
    workOverlapMm: arcLength(workSpan - 360),
    mmPerDegree,
  };
}

export type OrbitalResult = ReturnType<typeof calculateOrbitalWelding>;
type Point = { x: number; y: number };
const toPlotPoint = (radius: number, degrees: number): Point => {
  const radians = (-degrees * Math.PI) / 180;
  return { x: radius * Math.cos(radians), y: radius * Math.sin(radians) };
};

// Радиусы линий на схеме условные, не в миллиметрах.
export function buildOrbitalPlot(input: OrbitalInput, result: OrbitalResult) {
  const count = 400;
  const programSpan = input.programEndDeg - input.programStartDeg;
  // Для углов подачи и оттяжки проволоки сохранена формула Excel (X27/X28): в знаменателе угловая координата Лист1!B3, а не диаметр трубы.
  const wireAngleDenominator = Math.PI * ((3 * programSpan) / count + input.programStartDeg + 270);
  const speedMmPerSecond = (input.speedMPerMin * 1000) / 60;
  const wireDegrees = (ms: number) =>
    (360 * (ms * 0.001) * speedMmPerSecond) / wireAngleDenominator;
  const wireStartDeg = input.laserOnDeg + wireDegrees(input.wireStartDelayMs);
  const wireEndDeg = input.programEndDeg - wireDegrees(input.wireEndLeadMs);

  const points = (startDeg: number, endDeg: number, radius: (i: number) => number) =>
    Array.from({ length: count }, (_, i) =>
      toPlotPoint(radius(i), startDeg + 270 + ((i + 2) * (endDeg - startDeg)) / count),
    );
  const movement = points(input.programStartDeg, input.programEndDeg, (i) => 2001 + i);
  const rise = points(result.riseStartDeg, result.riseEndDeg, () => 3441);
  const work = points(result.workStartDeg, result.workEndDeg, (i) => 3441 + i);
  const fall = points(result.fallStartDeg, result.fallEndDeg, () => 3840);
  const wire = points(wireStartDeg, wireEndDeg, (i) => 2721 + i);
  const start = [{ x: 0, y: 0 }, { x: movement[0].x * 1.95, y: movement[0].y * 1.95 }];
  const end = [{ x: 0, y: 0 }, fall[count - 1]];

  return { movement, rise, work, fall, wire, start, end, wireStartDeg, wireEndDeg };
}
