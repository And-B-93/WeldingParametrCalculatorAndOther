import { persentToSpeed, speedToPercent } from "../../utils/formulasForDKPKuka";

interface DKPKukaCalculatorProps {
    diameter: number | null;
    value: number | null;
    direction: "toSpeed" | "toPercent";
}

export default function DKPKukaCalculator({
    diameter,
    value,
    direction,
}: DKPKukaCalculatorProps) {
    const toSpeed = direction === "toSpeed";
    const unit = toSpeed ? "м/мин" : "%";
    const fieldId = toSpeed ? "kuka-percent" : "kuka-speed";
    let result: number | null = null;

    if (diameter !== null && value !== null) {
        result = toSpeed
            ? persentToSpeed({ diametrOfDetail: diameter, percent: value })
            : speedToPercent({ diametrOfDetail: diameter, speed: value });
    }

    const outOfRange = result !== null && !Number.isFinite(result);
    const resultText = result === null || outOfRange
        ? "—"
        : result.toFixed(3).replace(".", ",") + " " + unit;

    return (
        <>
            <dl className="orbital-metrics">
                <div>
                    <dt>{toSpeed ? "Линейная скорость" : "Скорость позиционера"}</dt>
                    <dd><output htmlFor={"kuka-diameter " + fieldId}>{resultText}</output></dd>
                </div>
            </dl>
            {outOfRange && <p className="orbital-error" role="status">Число вне диапазона расчёта.</p>}
            {!toSpeed && !outOfRange && result !== null && result > 100 && (
                <p className="orbital-error" role="status">Расчётное значение больше 100%.</p>
            )}
        </>
    );
}
