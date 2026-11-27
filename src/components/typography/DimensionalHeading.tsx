export type DimensionalVariant =
  | "hero"
  | "page"
  | "page-instructions"
  | "section"
  | "marquee"
  | "utility";

interface DimensionalHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "div";
  variant?: DimensionalVariant;
  lines?: string[];
  centered?: boolean;
  className?: string;
}

export function DimensionalHeading({
  text,
  as: Tag = "h2",
  variant = "section",
  lines,
  centered = false,
  className = "",
}: DimensionalHeadingProps) {
  const classes = [
    "dim-heading",
    `dim-heading--${variant}`,
    centered ? "dim-heading--center" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (lines && lines.length > 0) {
    return (
      <Tag className={classes} aria-label={text}>
        {lines.map((line, idx) => (
          <span key={idx} style={{ display: "block" }}>
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return <Tag className={classes}>{text}</Tag>;
}
