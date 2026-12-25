// Принимаем десятичное число с точкой или запятой.
export function parseDecimal(raw: string): number | null {
    const text = raw.trim().replace(",", ".");
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;

    const value = Number(text);
    return Number.isFinite(value) ? value : null;
}
