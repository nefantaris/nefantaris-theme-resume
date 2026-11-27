import type { DirectiveProps } from "nefantaris";
import classNames from "../classNames";
import ChipList from "../components/ChipList";
import type { ContentGroup } from "../components/contentNodes";
import {
    childElements,
    childNodes,
    groupAtHeading,
    isCodeRow,
    isLinkList,
    soleImageOf,
} from "../components/contentNodes";

const threeColumnMinimum = 3;
const columnsPerRow = 3;

type CardProps = {
    entry: ContentGroup;
};

const Card = ({ entry }: CardProps) => {
    const { heading, body } = entry;
    const coverParagraph = body.find((node) => soleImageOf(node) !== undefined);
    const cover = coverParagraph && soleImageOf(coverParagraph);
    const tagRow = body.find(isCodeRow);
    const linkList = body.find(isLinkList);
    const text = body.filter(
        (node) =>
            node !== coverParagraph && node !== tagRow && node !== linkList
    );

    return (
        <article
            data-part="card"
            data-card=""
            className="border-brand-border bg-brand-surface flex flex-col overflow-hidden rounded-md border"
        >
            {cover && (
                <figure className="m-0 aspect-video [&>img]:size-full [&>img]:rounded-none [&>img]:object-cover">
                    {cover}
                </figure>
            )}
            <div className="flex grow flex-col p-5">
                {heading && (
                    <h3 className="font-heading mt-0 text-lg leading-7 text-balance">
                        {heading.props.children}
                    </h3>
                )}
                {text.length > 0 && (
                    <div className="[&>p]:text-brand-muted mt-2 text-sm leading-6 [&>p]:mt-0 [&>p+p]:mt-2 [&>ul]:mt-2 [&>ul]:pl-4 [&>ul>li]:mt-1 [&>ul>li]:pl-0.5">
                        {text}
                    </div>
                )}
                {tagRow && (
                    <ChipList
                        size="sm"
                        className="mt-4"
                        items={childElements(tagRow).map(
                            (code) => code.props.children
                        )}
                    />
                )}
                {linkList && (
                    <ul
                        data-external-links=""
                        className="[&_a]:text-brand-text [&_a:hover]:text-brand-primary mt-auto flex list-none flex-wrap gap-x-4 gap-y-1 pt-5 pl-0 text-sm font-medium [&_a]:no-underline [&_a]:transition-colors [&_a]:duration-100 [&>li]:mt-0 [&>li]:pl-0"
                    >
                        {childElements(linkList)}
                    </ul>
                )}
            </div>
        </article>
    );
};

const Cards = ({ children }: DirectiveProps) => {
    const entries = groupAtHeading(childNodes(children), "h3");
    const hasThreeColumns =
        entries.length >= threeColumnMinimum &&
        entries.length % columnsPerRow !== 1;

    return (
        <div
            data-part="cards"
            data-cards=""
            className={classNames(
                "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2",
                hasThreeColumns && "lg:grid-cols-3"
            )}
        >
            {entries.map((entry, index) => (
                <Card key={index} entry={entry} />
            ))}
        </div>
    );
};

export default Cards;
