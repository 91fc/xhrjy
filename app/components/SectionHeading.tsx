import Link from "next/link";

interface SectionHeadingProps {
  title: string;
  link?: { label: string; href: string };
}

export function SectionHeading({ title, link }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {link && <Link href={link.href}>{link.label}</Link>}
    </div>
  );
}
