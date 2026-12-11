import type { buildOrbitalPlot } from "../../utils/calculatorForOrbitalWelding";

const legend = [
  { key: "movement", label: "Движение", color: "#8795ad" },
  { key: "wire", label: "Проволока", color: "#a78bfa" },
  { key: "rise", label: "Нарастание", color: "#38bdf8" },
  { key: "work", label: "Рабочая мощность", color: "#10b981" },
  { key: "fall", label: "Спад", color: "#f59e0b" },
  { key: "start", label: "Начало", color: "#64748b" },
  { key: "end", label: "Конец", color: "#f87171" },
] as const;

export default function OrbitalWeldingChart({ plot }: { plot: ReturnType<typeof buildOrbitalPlot> }) {
  return (
    <figure className="orbital-chart">
      <figcaption className="orbital-section-title">Схема прохода</figcaption>
      <svg viewBox="-4250 -4250 8500 8500" role="img" aria-label="Круговая схема движения, подачи проволоки и участков мощности">
        {[2000, 2720, 3440, 3840].map((r) => (
          <circle key={r} r={r} fill="none" stroke="var(--border)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
        {legend.map(({ key, color }, index) => (
          <polyline
            key={key}
            points={plot[key].map(({ x, y }) => x + "," + -y).join(" ")}
            fill="none"
            stroke={color}
            strokeWidth={index < 5 ? 2.5 : 1.5}
            strokeDasharray={index < 5 ? undefined : "5 4"}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <ul className="orbital-legend">
        {legend.map(({ key, color, label }) => (
          <li key={key}><span aria-hidden="true" style={{ backgroundColor: color }} />{label}</li>
        ))}
      </ul>
      <p className="orbital-caption">Радиусы линий условные и не показывают диаметр трубы.</p>
    </figure>
  );
}
