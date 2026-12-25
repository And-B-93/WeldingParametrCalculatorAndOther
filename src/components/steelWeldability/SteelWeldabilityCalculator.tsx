import {
  calculateCarbonEquivalent,
  calculateHotCracking,
  calculateChromiumEquivalent,
  calculateNickelEquivalent,
  type SteelComposition,
} from "../../utils/formulasForSteelWeldability";

interface SteelWeldabilityCalculatorProps {
  composition: SteelComposition | null;
}

const weldabilityRanges = [
  { range: "До 0,35", label: "Хорошая свариваемость" },
  { range: "0,35–0,45", label: "Удовлетворительная свариваемость" },
  { range: "0,45–0,60", label: "Ограниченная свариваемость" },
  { range: "Выше 0,60", label: "Плохая свариваемость" },
];

function getWeldabilityRange(value: number) {
  // Выбор диапазона по результату, без округления до отображаемых трёх знаков.
  if (value < 0.35) return 0;
  if (value < 0.45) return 1;
  if (value <= 0.6) return 2;
  return 3;
}

function formatResult(value: number, digits: number, limits: number[] = []) {
  let fractionDigits = digits;

  while (true) {
    const text = value.toLocaleString("ru-RU", {
      minimumFractionDigits: digits,
      maximumFractionDigits: fractionDigits,
    });
    const shownValue = Number(text.replace(",", "."));

    // Не показываем пограничное число, если результат на самом деле выше или ниже.
    if (
      shownValue === value ||
      !limits.includes(shownValue) ||
      fractionDigits >= 15
    ) {
      return text;
    }

    fractionDigits += 1;
  }
}

export default function SteelWeldabilityCalculator({
  composition,
}: SteelWeldabilityCalculatorProps) {
  // Убираем шум вычислений с дробями перед сравнением с границами.
  const carbonEquivalent =
    composition === null
      ? null
      : Number(calculateCarbonEquivalent(composition).toPrecision(14));
  const carbon =
    carbonEquivalent === null
      ? "—"
      : formatResult(carbonEquivalent, 3, [0.35, 0.45, 0.6]) + " %";
  const currentRange =
    carbonEquivalent === null ? -1 : getWeldabilityRange(carbonEquivalent);
  const hcs =
    composition === null
      ? null
      : Number(calculateHotCracking(composition).toPrecision(14));
  const hotCracking = hcs === null ? "—" : formatResult(hcs, 2, [1.6, 2, 4]);
  const chromium =
    composition === null
      ? "—"
      : formatResult(calculateChromiumEquivalent(composition), 2) + " %";
  const nickel =
    composition === null
      ? "—"
      : formatResult(calculateNickelEquivalent(composition), 2) + " %";

  return (
    <div className="steel-results" aria-live="polite">
      <section className="orbital-panel">
        <h2 className="orbital-section-title">Углеродный эквивалент</h2>
        <p className="steel-number">{carbon}</p>
        <ul
          className="steel-ranges"
          aria-label="Диапазоны свариваемости по МИС"
        >
          {weldabilityRanges.map(({ range, label }, index) => (
            <li
              key={range}
              aria-current={index === currentRange ? "true" : undefined}
            >
              <strong>{range}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="orbital-panel">
        <h2 className="orbital-section-title">Склонность к горячим трещинам</h2>
        <p className="steel-number">{hotCracking}</p>
        <p className="orbital-caption steel-hcs-note">
          Сварные швы потенциально склонны к образованию горячих трещин:
        </p>
        <ul className="steel-hcs-limits">
          <li>
            при <strong>HCS &gt; 4</strong>;
          </li>
          <li>
            при <strong>HCS &gt; 1,6…2</strong> для высокопрочных сталей большой
            толщины.
          </li>
        </ul>
      </section>
      <section className="orbital-panel">
        <h2 className="orbital-section-title">Эквиваленты хрома и никеля</h2>
        <div className="steel-equivalents">
          <div>
            <p className="orbital-caption">Cr экв.</p>
            <p className="steel-number">{chromium}</p>
          </div>
          <div>
            <p className="orbital-caption">Ni экв.</p>
            <p className="steel-number">{nickel}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
