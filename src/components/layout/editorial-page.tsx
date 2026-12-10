import type { ReactNode } from "react";

type EditorialPageProps = {
  children: ReactNode;
  description: string;
  eyebrow: string;
  title: string;
};

export function EditorialPage({
  children,
  description,
  eyebrow,
  title,
}: EditorialPageProps) {
  return (
    <main className="editorial-page page-gutter">
      <div className="editorial-page__inner content-width">
        <p className="eyebrow editorial-page__eyebrow">{eyebrow}</p>
        <h1 className="editorial-page__title">{title}</h1>
        <p className="editorial-page__description">{description}</p>
        {children}
      </div>
    </main>
  );
}
