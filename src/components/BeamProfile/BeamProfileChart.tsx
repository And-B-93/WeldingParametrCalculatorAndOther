import { Group } from "@visx/group";
import { LinePath, Line, Area } from "@visx/shape";
import { scaleLinear } from "@visx/scale";
import { AxisBottom, AxisLeft } from "@visx/axis";
import { GridRows, GridColumns } from "@visx/grid";
import { curveMonotoneX, curveMonotoneY } from "@visx/curve";

const width = 1080;
const height = 350;
const margin = { top: 30, bottom: 40, left: 50, right: 20 };
const innerWidth = width - margin.left - margin.right;
const innerHeight = height - margin.top - margin.bottom;
const mobile = {
  width: 320,
  height: 420,
  left: 43,
  top: 30,
  plotWidth: 254,
  plotHeight: 338,
};
const beamColor = "#fa0707ff";
const tickColor = "var(--text-h, currentColor)";

type BeamPoint = { z: number; radius: number };

function MobileBeamProfile({
  data,
  maxRadius,
}: {
  data: BeamPoint[];
  maxRadius: number;
}) {
  const { width, height, left, top, plotWidth, plotHeight } = mobile;
  const radiusScale = scaleLinear({
    domain: [-maxRadius * 1.1, maxRadius * 1.1],
    range: [0, plotWidth],
    nice: true,
  });
  const distanceScale = scaleLinear({
    domain: [data[0].z, data[data.length - 1].z],
    range: [plotHeight, 0],
  });
  const leftEdge = (d: BeamPoint) => radiusScale(-d.radius);
  const rightEdge = (d: BeamPoint) => radiusScale(d.radius);
  const distance = (d: BeamPoint) => distanceScale(d.z);
  const tickLabelProps = { fill: tickColor, fontSize: 11 };

  return (
    <svg
      className="beam-profile--mobile"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Профиль пучка: расстояние от фокуса по вертикали, радиус по горизонтали"
    >
      <text x={left} y={16} fill={tickColor} fontSize={13}>
        Расстояние от фокуса, мм
      </text>
      <Group left={left} top={top}>
        <GridRows
          scale={distanceScale}
          width={plotWidth}
          numTicks={6}
          strokeDasharray="3,3"
          stroke="var(--border)"
        />
        <GridColumns
          scale={radiusScale}
          height={plotHeight}
          numTicks={4}
          strokeDasharray="3,3"
          stroke="var(--border)"
        />
        <Area
          data={data}
          x0={leftEdge}
          x1={rightEdge}
          y={distance}
          fill={beamColor}
          fillOpacity={0.15}
          stroke="none"
          curve={curveMonotoneY}
        />
        <LinePath
          data={data}
          x={leftEdge}
          y={distance}
          stroke={beamColor}
          strokeWidth={2}
          curve={curveMonotoneY}
        />
        <LinePath
          data={data}
          x={rightEdge}
          y={distance}
          stroke={beamColor}
          strokeWidth={2}
          curve={curveMonotoneY}
        />
        <Line
          from={{ x: radiusScale(0), y: 0 }}
          to={{ x: radiusScale(0), y: plotHeight }}
          stroke="#888"
          strokeDasharray="4,4"
        />
        <AxisBottom
          top={plotHeight}
          scale={radiusScale}
          numTicks={4}
          stroke={tickColor}
          tickStroke={tickColor}
          tickLabelProps={tickLabelProps}
        />
        <AxisLeft
          scale={distanceScale}
          numTicks={6}
          stroke={tickColor}
          tickStroke={tickColor}
          tickLabelProps={tickLabelProps}
        />
      </Group>
      <text
        x={left + plotWidth / 2}
        y={height - 10}
        textAnchor="middle"
        fill={tickColor}
        fontSize={13}
      >
        Радиус пучка, мм
      </text>
    </svg>
  );
}

export function BeamProfileChart({ data }: { data: BeamPoint[] }) {
  if (!data.length) {
    return (
      <p>
        Нет данных для отображения профиля пучка. Проверьте введённые параметры.
      </p>
    );
  }

  const zScale = scaleLinear({
    domain: [data[0].z, data[data.length - 1].z],
    range: [0, innerWidth],
  });
  const maxRadius = Math.max(...data.map((d) => d.radius));
  const yScale = scaleLinear({
    domain: [-maxRadius * 1.1, maxRadius * 1.1],
    range: [innerHeight, 0],
    nice: true,
  });

  return (
    <div>
      <h3>Профиль лазерного пучка</h3>
      <svg
        className="beam-profile--desktop"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ maxWidth: "100%", height: "auto" }}
      >
        <Group left={margin.left} top={margin.top}>
          <GridRows
            scale={yScale}
            width={innerWidth}
            strokeDasharray="3,3"
            stroke="#e0e0e0"
          />
          <GridColumns
            scale={zScale}
            height={innerHeight}
            strokeDasharray="3,3"
            stroke="#e0e0e0"
          />
          <AxisBottom
            tickLabelProps={{ fill: tickColor }}
            top={innerHeight}
            scale={zScale}
            label="Расстояние от фокуса, мм"
          />
          <AxisLeft
            tickLabelProps={{ fill: tickColor }}
            scale={yScale}
            label="Радиус пучка, мм"
          />
          <Area
            data={data}
            x={(d) => zScale(d.z)}
            y0={(d) => yScale(-d.radius)}
            y1={(d) => yScale(d.radius)}
            fill={beamColor}
            fillOpacity={0.15}
            stroke="none"
            curve={curveMonotoneX}
          />
          <LinePath
            data={data}
            x={(d) => zScale(d.z)}
            y={(d) => yScale(d.radius)}
            stroke={beamColor}
            strokeWidth={2.5}
            curve={curveMonotoneX}
          />
          <LinePath
            data={data}
            x={(d) => zScale(d.z)}
            y={(d) => yScale(-d.radius)}
            stroke={beamColor}
            strokeWidth={2.5}
            curve={curveMonotoneX}
          />
          <Line
            from={{ x: 0, y: yScale(0) }}
            to={{ x: innerWidth, y: yScale(0) }}
            stroke="#888"
            strokeWidth={1}
            strokeDasharray="4,4"
          />
        </Group>
      </svg>
      <MobileBeamProfile data={data} maxRadius={maxRadius} />
    </div>
  );
}
