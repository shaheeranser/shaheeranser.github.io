import type { ReactNode } from "react";

export function SectionHeader({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <header className="section-head">
      <h2 className="section-title">{title}</h2>
      {aside ? <div className="section-aside">{aside}</div> : null}
    </header>
  );
}
