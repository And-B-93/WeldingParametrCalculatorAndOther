import { parseDecimal } from "./parseDecimal";

type FieldResults = {
    value: number | null;
    error: string | null;
}

function readNumber(rawValue: string): FieldResults {
    const text = rawValue.trim();

    if (text === "") {
        return { value: null, error: "Необходимо заполнить поле" }
    }

    const value = parseDecimal(text);
    if (value === null) {
        return { value: null, error: "Введите десятичное число" };
    }

    return { value, error: null }
}

export function validateKukaDkpForm(
    diameterText: string,
    percentText: string,
    speedText: string,
) {
    let diameter = readNumber(diameterText);
    let percent = readNumber(percentText);
    let speed = readNumber(speedText);

    if (diameter.value !== null && diameter.value <= 0) {
        diameter = { value: null, error: "Диаметр должен быть больше нуля" };
    }

    if (percent.value !== null && (percent.value < 0 || percent.value > 100)) {
        percent = { value: null, error: "Введите процент от 0 до 100" };
    }

    if (speed.value !== null && speed.value < 0) {
        speed = { value: null, error: "Скорость не может быть отрицательной" };
    }

    return { diameter, percent, speed };
}