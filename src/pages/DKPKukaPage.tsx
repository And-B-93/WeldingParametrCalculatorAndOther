import { useState } from "react";
import InputFieldsDKPKuka from "../components/KukaDKP/InputFieldsDKPKuka";
import DKPKukaCalculator from "../components/KukaDKP/DKPKukaCalculator";
import { validateKukaDkpForm } from "../forms/kukaDKPForms";
import "../components/orbitalWelding/orbitalWelding.css";

export default function DKPKukaPage() {
    const [diameterText, setDiameterText] = useState("");
    const [percentText, setPercentText] = useState("");
    const [speedText, setSpeedText] = useState("");

    const { diameter, percent, speed } = validateKukaDkpForm(
        diameterText,
        percentText,
        speedText,
    );

    return (
        <div className="orbital-module">
            <h1>Позиционер KUKA</h1>
            <p className="orbital-intro">Пересчёт линейной скорости и процента скорости позиционера DKP.</p>

            <form className="orbital-inputs" onSubmit={(event) => event.preventDefault()}>
                <fieldset className="orbital-panel orbital-inputs">
                    <legend className="orbital-section-title">Общий параметр</legend>
                    <InputFieldsDKPKuka
                        id="kuka-diameter"
                        label="Наружный диаметр детали"
                        unit="мм"
                        value={diameterText}
                        error={diameter.error}
                        onChange={setDiameterText}
                    />
                </fieldset>

                <div className="orbital-layout">
                    <fieldset className="orbital-panel orbital-inputs">
                        <legend className="orbital-section-title">Из % в м/мин</legend>
                        <InputFieldsDKPKuka
                            id="kuka-percent"
                            label="Скорость позиционера"
                            unit="%"
                            value={percentText}
                            error={percent.error}
                            onChange={setPercentText}
                        />
                        <DKPKukaCalculator direction="toSpeed" diameter={diameter.value} value={percent.value} />
                    </fieldset>

                    <fieldset className="orbital-panel orbital-inputs">
                        <legend className="orbital-section-title">Из м/мин в %</legend>
                        <InputFieldsDKPKuka
                            id="kuka-speed"
                            label="Линейная скорость"
                            unit="м/мин"
                            value={speedText}
                            error={speed.error}
                            onChange={setSpeedText}
                        />
                        <DKPKukaCalculator direction="toPercent" diameter={diameter.value} value={speed.value} />
                    </fieldset>
                </div>
            </form>
        </div>
    );
}
