export interface DKPKukaInput {
    diametrOfDetail: number
    speed: number
    percent: number
}

const timeToOneAround = 4.25
const percentToOneAround = 72


export function persentToSpeed(input: Pick<DKPKukaInput, "diametrOfDetail" | "percent">) {
    const { diametrOfDetail, percent } = input
    const LenthOfCircl = Math.PI * diametrOfDetail
    const V72 = LenthOfCircl / timeToOneAround
    const speed = V72 * percent / percentToOneAround
    return speed * 60 / 1000
}

export function speedToPercent(input: Pick<DKPKukaInput, "diametrOfDetail" | "speed">) {
    const { diametrOfDetail, speed } = input
    const LenthOfCircl = Math.PI * diametrOfDetail
    const V72 = LenthOfCircl / timeToOneAround
    const percent = percentToOneAround * (speed * 1000 / 60) / V72
    return percent
}