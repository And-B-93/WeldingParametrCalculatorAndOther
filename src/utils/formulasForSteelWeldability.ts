export type SteelComposition = {
    C: number;
    Mn: number;
    Cr: number;
    Mo: number;
    V: number;
    Ni: number;
    Cu: number;
    Si: number;
    Nb: number;
    S: number;
    P: number;
};

// Расчёт углеродного эквивалента по формуле МИС (IIW).
export function calculateCarbonEquivalent({ C, Mn, Cr, Mo, V, Ni, Cu }: SteelComposition) {
    return C + Mn / 6 + (Cr + Mo + V) / 5 + (Ni + Cu) / 15;
}

// Расчёт показателя склонности к горячим трещинам по заданной формуле HCS.
export function calculateHotCracking({ C, S, P, Si, Ni }: SteelComposition) {
    return C * (S + P + Si / 25 + Ni / 100) * 1000;
}

// Расчёт эквивалента хрома по Шеффлеру.
export function calculateChromiumEquivalent({ Cr, Mo, Si, Nb }: SteelComposition) {
    return Cr + Mo + 1.5 * Si + 0.5 * Nb;
}

// Расчёт эквивалента никеля по Шеффлеру.
export function calculateNickelEquivalent({ Ni, C, Mn }: SteelComposition) {
    return Ni + 30 * C + 0.5 * Mn;
}
