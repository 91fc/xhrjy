import { ReactNode } from "react";

interface ContentArticleProps {
  wide?: boolean;
  children: ReactNode;
}

export function ContentArticle({ wide, children }: ContentArticleProps) {
  return (
    <article className={`content${wide ? " wide" : ""}`}>{children}</article>
  );
}
