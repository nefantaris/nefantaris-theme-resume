import type { DirectiveProps } from "nefantaris";
import { cloneElement } from "react";
import type { ContentElement } from "../components/contentNodes";
import {
    childElements,
    childNodes,
    elementChildren,
    isAnchor,
    isTag,
} from "../components/contentNodes";

const assetPathPrefix = "/assets/";

const buttonsClasses = [
    "mt-6",
    "[&>ul]:mt-0 [&>ul]:flex [&>ul]:list-none [&>ul]:flex-wrap [&>ul]:gap-3",
    "[&>ul]:pl-0",
    "[&>ul>li]:mt-0 [&>ul>li]:pl-0",
    "[&>ul>li>a]:inline-flex [&>ul>li>a]:min-h-11 [&>ul>li>a]:items-center",
    "[&>ul>li>a]:rounded-md [&>ul>li>a]:border [&>ul>li>a]:border-brand-border",
    "[&>ul>li>a]:bg-brand-surface",
    "[&>ul>li>a]:px-5 [&>ul>li>a]:text-sm [&>ul>li>a]:font-semibold",
    "[&>ul>li>a]:leading-6 [&>ul>li>a]:text-brand-text",
    "[&>ul>li>a]:no-underline [&>ul>li>a]:transition-colors",
    "[&>ul>li>a]:duration-100",
    "[&>ul>li>a:hover]:border-brand-muted [&>ul>li>a:hover]:text-brand-text",
    "[&>ul>li:first-child>a]:border-brand-primary",
    "[&>ul>li:first-child>a]:bg-brand-primary",
    "[&>ul>li:first-child>a]:text-brand-onPrimary",
    "[&>ul>li:first-child>a:hover]:border-brand-primaryHover",
    "[&>ul>li:first-child>a:hover]:bg-brand-primaryHover",
    "[&>ul>li:first-child>a:hover]:text-brand-onPrimary",
].join(" ");

const printableHref = (href: string): string =>
    href.replace(/^(?:mailto:|https?:\/\/)(?:www\.)?/, "").replace(/\/$/, "");

const anchorOf = (item: ContentElement): ContentElement | undefined => {
    const elements = childElements(item);
    const paragraph = elements.find((element) => isTag(element, "p"));
    return (
        elements.find(isAnchor) ??
        (paragraph && childElements(paragraph).find(isAnchor))
    );
};

type ButtonItemProps = {
    item: ContentElement;
};

const ButtonItem = ({ item }: ButtonItemProps) => {
    const anchor = anchorOf(item);

    if (!anchor) {
        return <li>{elementChildren(item)}</li>;
    }

    const href = anchor.props.href ?? "";

    return (
        <li
            data-print-hidden={
                href.startsWith(assetPathPrefix) ? "" : undefined
            }
        >
            {cloneElement(anchor, {
                "data-part": "button",
                "data-print-href": printableHref(href),
            })}
        </li>
    );
};

const Buttons = ({ children }: DirectiveProps) => {
    const nodes = childNodes(children);
    const list = nodes.find((node) => isTag(node, "ul"));
    const rest = nodes.filter((node) => node !== list);

    return (
        <div
            data-part="buttons"
            data-buttons=""
            data-external-links=""
            className={buttonsClasses}
        >
            {list && (
                <ul>
                    {childElements(list).map((item, index) => (
                        <ButtonItem key={index} item={item} />
                    ))}
                </ul>
            )}
            {rest}
        </div>
    );
};

export default Buttons;
