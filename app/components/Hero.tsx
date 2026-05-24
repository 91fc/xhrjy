import Link from "next/link";

interface HeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  primaryAction: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
}

export function Hero({
  eyebrow,
  title,
  lead,
  primaryAction,
  secondaryAction,
}: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="hero-actions">
          <Link className="button" href={primaryAction.href}>
            {primaryAction.label}
          </Link>
          {secondaryAction && (
            <Link className="button secondary" href={secondaryAction.href}>
              {secondaryAction.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
