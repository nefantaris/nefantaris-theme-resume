import type { ReactNode } from "react";
import classNames from "../classNames";

type ChipListProps = {
    items: ReactNode[];
    size: "md" | "sm";
    className?: string;
};

const ChipList = ({ items, size, className }: ChipListProps) => (
    <ul
        className={classNames(
            "flex list-none flex-wrap pl-0",
            size === "md" ? "gap-2" : "gap-1.5",
            className
        )}
    >
        {items.map((item, index) => (
            <li
                key={index}
                data-part="tag"
                className={classNames(
                    "border-brand-border bg-brand-surface mt-0 rounded-md border leading-5",
                    size === "md"
                        ? "text-brand-text px-2.5 py-1 text-sm"
                        : "text-brand-muted px-2 py-0.5 text-xs"
                )}
            >
                {item}
            </li>
        ))}
    </ul>
);

export default ChipList;
