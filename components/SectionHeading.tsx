import { ReactNode } from "react";

export function SectionHeading({ title, subtitle }: { title: ReactNode; subtitle?: ReactNode }) {
  return (
    <div className="mb-10 md:mb-14">
      <h2>{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl">{subtitle}</p>}
    </div>
  );
}


