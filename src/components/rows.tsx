import type { ReactNode } from "react";

// A narrow label column that moves above the content when space runs out.
const row = "flex flex-wrap gap-x-6";
const label = "flex-[0_0_172px]";
const content = "min-w-0 flex-[1_1_320px]";

export const DatedItem = ({ period, children }: { period: string; children: ReactNode }) => (
    <li className={row}>
        <span className={`${label} text-[1rem] leading-[1.75] text-muted`}>{period}</span>
        <div className={content}>{children}</div>
    </li>
);

/** Use inside a dl. */
export const DefinitionRow = ({ term, children }: { term: string; children: ReactNode }) => (
    <div className={row}>
        <dt className={`${label} font-bold`}>{term}</dt>
        <dd className={content}>{children}</dd>
    </div>
);
