import { ReactNode } from "react";

interface CardProps {
  title: string;
  children: ReactNode;
  highlight?: boolean;
  icon?: ReactNode;
}

export function Card({ title, children, highlight, icon }: CardProps) {
  return (
    <section className={`card${highlight ? " highlight" : ""}`}>
      {icon && <div className="card-icon">{icon}</div>}
      <h3>{title}</h3>
      {children}
    </section>
  );
}
