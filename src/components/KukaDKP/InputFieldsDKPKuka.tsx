interface InputFieldsDKPKukaProps {
    id: string;
    label: string;
    unit: string;
    value: string;
    error: string | null;
    onChange: (value: string) => void;
}

export default function InputFieldsDKPKuka({
    id,
    label,
    unit,
    value,
    error,
    onChange,
}: InputFieldsDKPKukaProps) {
    const visibleError = value !== "" ? error : null;
    const errorId = id + "-error";

    return (
        <div className="orbital-field">
            <label htmlFor={id}>{label}</label>
            <div className="orbital-input-row">
                <input
                    id={id}
                    type="text"
                    inputMode="decimal"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    aria-invalid={Boolean(visibleError)}
                    aria-describedby={visibleError ? errorId : undefined}
                />
                <span>{unit}</span>
            </div>
            {visibleError && <span id={errorId} className="orbital-error">{visibleError}</span>}
        </div>
    );
}
