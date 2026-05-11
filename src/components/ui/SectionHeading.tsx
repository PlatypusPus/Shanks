export function SectionHeading({
  eyebrow,
  title,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <header
      className={`flex flex-col gap-3 ${
        align === "center" ? "items-center text-center" : "items-start"
      }`}
    >
      {eyebrow ? (
        <span className="text-xs uppercase tracking-[0.3em] text-muted">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-display text-[clamp(2.5rem,8vw,6rem)] uppercase">
        {title}
      </h2>
    </header>
  );
}
