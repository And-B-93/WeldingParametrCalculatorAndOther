type PlaceholderProps = {
    title?: string;
};

export function Placeholder({ title }: PlaceholderProps) {
    const message = title
        ? "Модуль в стадии разработки"
        : "Скоро тут появится описание";

    return (
        <section className="welding-placeholder">
            {title && <h1>{title}</h1>}
            <p>{message}</p>
        </section>
    );
}
