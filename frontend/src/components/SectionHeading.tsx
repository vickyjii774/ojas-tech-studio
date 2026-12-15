import { SplitTextReveal } from "@/components/Motion";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className={"section-heading " + (light ? "section-heading-light" : "")}>
      {eyebrow && (
        <span className="eyebrow">
          <i />
          {eyebrow}
        </span>
      )}
      <h2>
        <SplitTextReveal text={title} />
      </h2>
      {text && <p>{text}</p>}
    </div>
  );
}

