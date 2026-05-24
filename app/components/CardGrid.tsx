import { ReactNode } from "react";

interface CardGridProps {
  columns: 2 | 3 | 4;
  children: ReactNode;
  className?: string;
}

const colMap = { 2: "two", 3: "three", 4: "four" } as const;

export function CardGrid({ columns, children, className }: CardGridProps) {
  const classes = `cards ${colMap[columns]}${className ? ` ${className}` : ""}`;
  return <div className={classes}>{children}</div>;
}
