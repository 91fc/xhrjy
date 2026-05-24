import { ReactNode } from "react";

interface CardProps {
  title: string;
  children: ReactNode;
  highlight?: boolean;
}

export function Card({ title, children, highlight }: CardProps) {
  return (
    <section className={`card${highlight ? " highlight" : ""}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
