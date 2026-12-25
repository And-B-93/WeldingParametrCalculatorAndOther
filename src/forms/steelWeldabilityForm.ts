import { parseDecimal } from "./parseDecimal";
import type { SteelComposition } from "../utils/formulasForSteelWeldability";

export type SteelElement = keyof SteelComposition;
export type SteelForm = Record<SteelElement, string>;

export const steelFields: { element: SteelElement; label: string }[] = [
    { element: "C", label: "Углерод" },
    { element: "Mn", label: "Марганец" },
    { element: "Cr", label: "Хром" },
    { element: "Mo", label: "Молибден" },
    { element: "V", label: "Ванадий" },
    { element: "Ni", label: "Никель" },
    { element: "Cu", label: "Медь" },
    { element: "Si", label: "Кремний" },
    { element: "Nb", label: "Ниобий" },
    { element: "S", label: "Сера" },
    { element: "P", label: "Фосфор" },
];

export const emptySteelForm: SteelForm = {
    C: "", Mn: "", Cr: "", Mo: "", V: "", Ni: "",
    Cu: "", Si: "", Nb: "", S: "", P: "",
};

export function validateSteelForm(form: SteelForm) {
    const values: SteelComposition = {
        C: 0, Mn: 0, Cr: 0, Mo: 0, V: 0, Ni: 0, Cu: 0, Si: 0, Nb: 0, S: 0, P: 0,
    };
    const errors: Partial<SteelForm> = {};
    let total = 0;

    for (const { element } of steelFields) {
        const text = form[element].trim();
        if (text === "") {
            errors[element] = "Укажи содержание элемента";
            continue;
        }

        const value = parseDecimal(text);
        if (value === null || value < 0 || value > 100) {
            errors[element] = "Введи число от 0 до 100";
            continue;
        }

        values[element] = value;
        total += value;
    }

    // Запас в сравнении нужен из-за округления дробей в JavaScript.
    const totalError = total > 100 + 1e-9 ? "Сумма массовых долей не может превышать 100 %." : "";
    const hasErrors = Object.keys(errors).length > 0 || totalError !== "";
    return { composition: hasErrors ? null : values, errors, totalError };
}
