import type { DirectiveProps, ThemeSettings } from "nefantaris";
import classNames from "../classNames";
import type { ContentElement, ContentGroup } from "../components/contentNodes";
import {
    childNodes,
    elementChildren,
    groupAtHeading,
    isTag,
} from "../components/contentNodes";

type DatesPlacement = ThemeSettings["experienceDates"];

type EntryLayout = {
    entry: string;
    role: string;
    meta: string;
    company: string;
    dates: string;
    details: string;
};

const entryLayouts: Record<DatesPlacement, EntryLayout> = {
    column: {
        entry: "sm:grid sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-x-8",
        role: "sm:col-start-2 sm:row-start-1",
        meta: "sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:block sm:pt-0.5",
        company: "",
        dates: "",
        details: "sm:col-start-2 sm:row-start-2",
    },
    right: {
        entry: "sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-8",
        role: "sm:col-start-1 sm:row-start-1",
        meta: "sm:contents",
        company: "sm:col-start-1 sm:row-start-2 sm:mt-1",
        dates: "sm:col-start-2 sm:row-start-1 sm:text-right",
        details: "sm:col-span-2 sm:row-start-3",
    },
    below: {
        entry: "",
        role: "",
        meta: "",
        company: "",
        dates: "",
        details: "",
    },
};

type EntryMetaProps = {
    meta: ContentElement;
    layout: EntryLayout;
};

const EntryMeta = ({ meta, layout }: EntryMetaProps) => {
    const nodes = elementChildren(meta);
    const breakIndex = nodes.findIndex((node) => isTag(node, "br"));
    const company = breakIndex === -1 ? nodes : nodes.slice(0, breakIndex);
    const dates = breakIndex === -1 ? [] : nodes.slice(breakIndex + 1);

    return (
        <div
            className={classNames(
                "mt-1 flex flex-wrap gap-x-3 text-sm leading-6",
                layout.meta
            )}
        >
            <p
                className={classNames(
                    "text-brand-text [&_a]:text-brand-text [&_a:hover]:text-brand-primary mt-0 font-medium [&_a]:no-underline [&_a]:transition-colors [&_a]:duration-100",
                    layout.company
                )}
            >
                {company}
            </p>
            {dates.length > 0 && (
                <p
                    className={classNames(
                        "text-brand-muted mt-0 tabular-nums",
                        layout.dates
                    )}
                >
                    {dates}
                </p>
            )}
        </div>
    );
};

type ExperienceEntryProps = {
    entry: ContentGroup;
    layout: EntryLayout;
};

const ExperienceEntry = ({ entry, layout }: ExperienceEntryProps) => {
    const { heading, body } = entry;
    const metaIndex = body.findIndex((node) => isTag(node, "p"));
    const meta = metaIndex === -1 ? undefined : body[metaIndex];
    const details = body.filter((_, index) => index !== metaIndex);

    if (!heading) {
        return (
            <div
                data-part="experience-entry"
                data-experience-entry=""
                className="py-6 first:pt-0 last:pb-0 [&>ul]:mt-0"
            >
                {body}
            </div>
        );
    }

    return (
        <article
            data-part="experience-entry"
            data-experience-entry=""
            className={classNames("py-6 first:pt-0 last:pb-0", layout.entry)}
        >
            <h3
                className={classNames(
                    "font-heading mt-0 text-lg leading-7 text-balance",
                    layout.role
                )}
            >
                {heading.props.children}
            </h3>
            {meta && isTag(meta, "p") && (
                <EntryMeta meta={meta} layout={layout} />
            )}
            {details.length > 0 && (
                <div
                    className={classNames(
                        "mt-3 [&>ul]:mt-0 [&>ul]:text-pretty",
                        layout.details
                    )}
                >
                    {details}
                </div>
            )}
        </article>
    );
};

const Experience = ({ settings, children }: DirectiveProps) => {
    const entries = groupAtHeading(childNodes(children), "h3");
    const layout = entryLayouts[settings.experienceDates];

    return (
        <div
            data-part="experience"
            data-experience=""
            className="divide-brand-border mt-6 divide-y"
        >
            {entries.map((entry, index) => (
                <ExperienceEntry key={index} entry={entry} layout={layout} />
            ))}
        </div>
    );
};

export default Experience;
