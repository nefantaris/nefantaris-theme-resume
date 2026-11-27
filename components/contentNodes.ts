import type { DirectiveProps } from "nefantaris";
import type { ReactElement, ReactNode } from "react";
import { Children, isValidElement } from "react";

export type ContentProps = {
    children?: ReactNode;
    src?: string;
    alt?: string;
    href?: string;
    target?: string;
    "data-print-href"?: string;
    "data-part"?: string;
};

export type ContentElement = ReactElement<ContentProps>;

export type ContentChild = Exclude<ReactNode, boolean | null | undefined>;

export type ContentGroup = {
    heading: ContentElement | undefined;
    body: ContentChild[];
};

export const isElement = (child: ReactNode): child is ContentElement =>
    isValidElement<ContentProps>(child);

export const isTag = (child: ReactNode, tag: string): child is ContentElement =>
    isElement(child) && child.type === tag;

export const isAnchor = (child: ReactNode): child is ContentElement =>
    isElement(child) && typeof child.props.href === "string";

export const isBlock = (
    child: ReactNode,
    directive: string
): child is ReactElement<DirectiveProps> =>
    isValidElement<DirectiveProps>(child) &&
    child.props.directive === directive;

const isBlankText = (child: ContentChild): boolean =>
    typeof child === "string" && child.trim() === "";

export const childNodes = (children: ReactNode): ContentChild[] =>
    Children.toArray(children);

export const elementChildren = (element: ContentElement): ContentChild[] =>
    childNodes(element.props.children);

export const childElements = (element: ContentElement): ContentElement[] =>
    elementChildren(element).filter(isElement);

const hasOnlyElementChildren = (element: ContentElement): boolean =>
    elementChildren(element).every(
        (child) => isElement(child) || isBlankText(child)
    );

export const textOf = (node: ReactNode): string =>
    childNodes(node)
        .map((child) => {
            if (isElement(child)) {
                return textOf(child.props.children);
            }
            if (typeof child === "string" || typeof child === "number") {
                return String(child);
            }
            return "";
        })
        .join("");

export const slugify = (text: string): string =>
    text
        .toLowerCase()
        .replaceAll(/[^a-z0-9]+/g, "-")
        .replaceAll(/^-+|-+$/g, "");

export const groupAtHeading = (
    children: ContentChild[],
    tag: string
): ContentGroup[] => {
    const groups: ContentGroup[] = [];
    for (const child of children) {
        if (isTag(child, tag)) {
            groups.push({ heading: child, body: [] });
            continue;
        }
        if (isBlankText(child)) {
            continue;
        }
        const last = groups.at(-1);
        if (last) {
            last.body.push(child);
        } else {
            groups.push({ heading: undefined, body: [child] });
        }
    }
    return groups;
};

export const soleImageOf = (
    child: ContentChild
): ContentElement | undefined => {
    if (!isTag(child, "p")) {
        return undefined;
    }
    const nodes = elementChildren(child).filter((node) => !isBlankText(node));
    const [only] = nodes;
    return nodes.length === 1 && isTag(only, "img") ? only : undefined;
};

export const isCodeRow = (child: ContentChild): child is ContentElement => {
    if (!isTag(child, "p") || !hasOnlyElementChildren(child)) {
        return false;
    }
    const elements = childElements(child);
    return (
        elements.length > 0 &&
        elements.every((element) => isTag(element, "code"))
    );
};

const isLinkItem = (item: ContentElement): boolean => {
    const nodes = elementChildren(item).filter((node) => !isBlankText(node));
    const [only] = nodes;
    if (nodes.length !== 1 || !isElement(only)) {
        return false;
    }
    return isAnchor(only) || (isTag(only, "p") && isLinkItem(only));
};

export const isLinkList = (child: ContentChild): child is ContentElement => {
    if (!isTag(child, "ul")) {
        return false;
    }
    const items = childElements(child);
    return items.length > 0 && items.every(isLinkItem);
};

export const listItemsOf = (list: ContentElement): ContentChild[][] =>
    childElements(list)
        .filter((item) => isTag(item, "li"))
        .map(elementChildren);
