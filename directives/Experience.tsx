import type { PropsWithChildren } from "react";
import type { ContentElement, ContentGroup } from "../components/contentNodes";
import {
    elementChildren,
    flattenChildren,
    groupAtHeading,
    isTag,
} from "../components/contentNodes";

type EntryMetaProps = {
    meta: ContentElement;
};

const EntryMeta = ({ meta }: EntryMetaProps) => {
    const nodes = elementChildren(meta);
    const breakIndex = nodes.findIndex((node) => isTag(node, "br"));
    const company = breakIndex === -1 ? nodes : nodes.slice(0, breakIndex);
    const dates = breakIndex === -1 ? [] : nodes.slice(breakIndex + 1);

    return (
        <div className="mt-1 flex flex-wrap gap-x-3 text-sm leading-6 sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:block sm:pt-0.5">
            <p className="text-brand-text [&_a]:text-brand-text [&_a:hover]:text-brand-primary mt-0 font-medium [&_a]:no-underline [&_a]:transition-colors [&_a]:duration-100">
                {company}
            </p>
            {dates.length > 0 && (
                <p className="text-brand-muted mt-0 tabular-nums">{dates}</p>
            )}
        </div>
    );
};

type ExperienceEntryProps = {
    entry: ContentGroup;
};

const ExperienceEntry = ({ entry }: ExperienceEntryProps) => {
    const { heading, body } = entry;
    const metaIndex = body.findIndex((node) => isTag(node, "p"));
    const meta = metaIndex === -1 ? undefined : body[metaIndex];
    const details = body.filter((_, index) => index !== metaIndex);

    if (!heading) {
        return (
            <div
                data-experience-entry=""
                className="py-6 first:pt-0 last:pb-0 [&>ul]:mt-0"
            >
                {body}
            </div>
        );
    }

    return (
        <article
            data-experience-entry=""
            className="py-6 first:pt-0 last:pb-0 sm:grid sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-x-8"
        >
            <h3 className="mt-0 text-lg leading-7 font-semibold text-balance sm:col-start-2 sm:row-start-1">
                {heading.props.children}
            </h3>
            {meta && isTag(meta, "p") && <EntryMeta meta={meta} />}
            {details.length > 0 && (
                <div className="mt-3 sm:col-start-2 sm:row-start-2 [&>ul]:mt-0 [&>ul]:text-pretty">
                    {details}
                </div>
            )}
        </article>
    );
};

const Experience = ({ children }: PropsWithChildren) => {
    const entries = groupAtHeading(flattenChildren(children), "h3");

    return (
        <div data-experience="" className="divide-brand-border mt-6 divide-y">
            {entries.map((entry, index) => (
                <ExperienceEntry key={index} entry={entry} />
            ))}
        </div>
    );
};

export default Experience;
