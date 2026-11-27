interface SectionLabelProps {
  text: string;
  tone?: "dark" | "light";
  className?: string;
}

export function SectionLabel({
  text,
  tone = "dark",
  className = "",
}: SectionLabelProps) {
  const isLight = tone === "light";
  return (
    <div className={`section-label ${className}`}>
      <span
        className={`section-label__box ${isLight ? "" : "section-label__box--dark"}`}
        aria-hidden="true"
      />
      <span
        className={`section-label__text ${isLight ? "section-label__text--white" : ""}`}
      >
        {text}
      </span>
    </div>
  );
}
