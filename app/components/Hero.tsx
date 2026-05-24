import Link from "next/link";

interface HeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  primaryAction: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  stats?: { value: string; label: string }[];
}

export function Hero({
  eyebrow,
  title,
  lead,
  primaryAction,
  secondaryAction,
  stats,
}: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <span className="hero-badge">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href={primaryAction.href}>
              {primaryAction.label}
            </Link>
            {secondaryAction && (
              <Link className="button button-outline" href={secondaryAction.href}>
                {secondaryAction.label}
              </Link>
            )}
          </div>
        </div>
        {stats && stats.length > 0 && (
          <div className="hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="hero-stat">
                <span className="hero-stat-value">{s.value}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
