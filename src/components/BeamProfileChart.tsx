import React from "react";
import { Group } from "@visx/group";
import { LinePath, Line, Area } from "@visx/shape";
import { scaleLinear } from "@visx/scale";
import { AxisBottom, AxisLeft } from "@visx/axis";
import { GridRows, GridColumns } from "@visx/grid";
import { curveMonotoneX } from "@visx/curve";

// Определяем размеры и отступы графика
const width = 1080;
const height = 350;
const margin = { top: 30, bottom: 40, left: 50, right: 20 };
const innerWidth = width - margin.left - margin.right;
const innerHeight = height - margin.top - margin.bottom;

interface BeamProfileChartProps {
  data: { z: number; radius: number }[];
}

export const BeamProfileChart: React.FC<BeamProfileChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div>
        Нет данных для отображения профиля пучка. Проверьте введённые параметры.
      </div>
    );
  }

  // Определяем масштабы для осей
  const zScale = scaleLinear({
    domain: [data[0].z, data[data.length - 1].z], // X: от min до max Z
    range: [0, innerWidth],
  });

  // Для Y масштаб берем с небольшим запасом, чтобы кривая не упиралась в верхнюю границу
  const maxRadius = Math.max(...data.map((d) => d.radius));
  const yScale = scaleLinear({
    domain: [-maxRadius * 1.1, maxRadius * 1.1],
    range: [innerHeight, 0], // Y: от 0 до max (инвертируем для SVG)
    nice: true,
  });

  return (
    <div>
      <h3>Профиль лазерного пучка</h3>
      <svg
        width={width}
        height={height}
        viewBox={`${0} 0 ${width} ${height}`}
        style={{ maxWidth: "100%", height: "auto" }}
      >
        <Group left={margin.left} top={margin.top}>
          {/* Сетка */}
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

          {/* Оси */}
          <AxisBottom
            tickLabelProps={{ fill: "var(--text-h, currentColor)" }}
            top={innerHeight}
            scale={zScale}
            label="Расстояние от фокуса, мм"
          />
          <AxisLeft
            tickLabelProps={{ fill: "var(--text-h, currentColor)" }}
            scale={yScale}
            label="Радиус пучка, мм"
          />

          {/* Затенённая область под кривой (визуально приятно) */}
          <Area
            data={data}
            x={(d) => zScale(d.z)}
            y0={(d) => yScale(-d.radius)}
            y1={(d) => yScale(d.radius)}
            fill="#fa0707ff"
            fillOpacity={0.15}
            stroke="none"
            curve={curveMonotoneX}
          />

          {/* Сама линия профиля */}
          <LinePath
            data={data}
            x={(d) => zScale(d.z)}
            y={(d) => yScale(d.radius)}
            stroke="#fa0707ff"
            strokeWidth={2.5}
            curve={curveMonotoneX}
          />

          {/* Нижняя ветвь профиля (отрицательный радиус) */}
          <LinePath
            data={data}
            x={(d) => zScale(d.z)}
            y={(d) => yScale(-d.radius)}
            stroke="#fa0707ff"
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
    </div>
  );
};
