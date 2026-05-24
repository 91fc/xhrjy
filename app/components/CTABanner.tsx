import Link from "next/link";

interface CTABannerProps {
  title: string;
  text: string;
  action: { label: string; href: string };
}

export function CTABanner({ title, text, action }: CTABannerProps) {
  return (
    <section className="section cta">
      <h2>{title}</h2>
      <p style={{ opacity: 0.9, marginBottom: 24 }}>{text}</p>
      <Link className="button button-cta" href={action.href}>
        {action.label}
      </Link>
    </section>
  );
}
