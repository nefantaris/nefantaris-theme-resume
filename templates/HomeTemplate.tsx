import type { TemplateProps } from "nefantaris";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import classNames from "../classNames";
import type {
    ContentChild,
    ContentElement,
    ContentGroup,
} from "../components/contentNodes";
import {
    flattenChildren,
    groupAtHeading,
    isElement,
    isTag,
    slugify,
    soleImageOf,
    textOf,
} from "../components/contentNodes";
import PostList from "../components/PostList";
import Prose from "../components/Prose";
import { railContentClasses, railGridClasses } from "../components/railGrid";
import Buttons from "../directives/Buttons";

const recentPostLimit = 3;
const recentPostsId = "recent-posts";
const recentPostsLabel = "Recent posts";
const sectionsNavigationLabel = "Sections";
const activeLineRatio = 0.15;

type HomeSection = {
    id: string;
    label: string;
    heading: ContentElement;
    body: ContentChild[];
};

type SectionLink = { id: string; label: string };

const uniqueId = (candidate: string, taken: Set<string>): string => {
    let id = candidate || "section";
    let suffix = 2;
    while (taken.has(id)) {
        id = `${candidate || "section"}-${suffix}`;
        suffix += 1;
    }
    taken.add(id);
    return id;
};

const toSections = (groups: ContentGroup[]): HomeSection[] => {
    const taken = new Set<string>([recentPostsId]);
    return groups.flatMap(({ heading, body }) => {
        if (!heading) {
            return [];
        }
        const label = textOf(heading.props.children);
        return [{ id: uniqueId(slugify(label), taken), label, heading, body }];
    });
};

type Hero = {
    portrait: ContentElement | undefined;
    metaLines: ContentChild[];
    callsToAction: ContentChild[];
    extras: ContentChild[];
};

const classifyHero = (nodes: ContentChild[]): Hero => {
    const hero: Hero = {
        portrait: undefined,
        metaLines: [],
        callsToAction: [],
        extras: [],
    };
    for (const node of nodes) {
        const image = soleImageOf(node);
        if (image && hero.portrait === undefined) {
            hero.portrait = image;
        } else if (isElement(node) && node.type === Buttons) {
            hero.callsToAction.push(node);
        } else if (isTag(node, "p")) {
            hero.metaLines.push(node);
        } else {
            hero.extras.push(node);
        }
    }
    return hero;
};

type PortraitProps = {
    image: ContentElement;
};

const Portrait = ({ image }: PortraitProps) => (
    <div data-portrait="" className="mb-8 lg:mb-0">
        <img
            src={image.props.src}
            alt={image.props.alt ?? ""}
            className="aspect-[4/5] w-28 rounded-md object-cover sm:w-32 lg:w-full"
        />
    </div>
);

type SectionIndexProps = {
    links: SectionLink[];
};

const SectionIndex = ({ links }: SectionIndexProps) => {
    const [activeId, setActiveId] = useState<string>();
    const sectionIds = links.map((link) => link.id).join(" ");

    useEffect(() => {
        const sections = sectionIds
            .split(" ")
            .flatMap((id) => document.getElementById(id) ?? []);
        let frame = 0;

        const topOf = (section: HTMLElement) =>
            section.getBoundingClientRect().top;

        const updateActive = () => {
            frame = 0;
            const line = globalThis.innerHeight * activeLineRatio;
            const isAtBottom =
                globalThis.innerHeight + globalThis.scrollY >=
                document.documentElement.scrollHeight - 1;
            const passed = sections.filter((section) => topOf(section) <= line);
            const hashId = decodeURIComponent(
                globalThis.location.hash.slice(1)
            );
            const linkedSection = sections.find(
                (section) =>
                    section.id === hashId &&
                    topOf(section) < globalThis.innerHeight
            );
            const current =
                isAtBottom && passed.length
                    ? (linkedSection ?? sections.at(-1))
                    : passed.at(-1);
            setActiveId(current?.id);
        };

        const scheduleUpdate = () => {
            if (!frame) {
                frame = requestAnimationFrame(updateActive);
            }
        };

        updateActive();
        globalThis.addEventListener("scroll", scheduleUpdate, {
            passive: true,
        });
        globalThis.addEventListener("resize", scheduleUpdate);
        globalThis.addEventListener("hashchange", scheduleUpdate);

        return () => {
            cancelAnimationFrame(frame);
            globalThis.removeEventListener("scroll", scheduleUpdate);
            globalThis.removeEventListener("resize", scheduleUpdate);
            globalThis.removeEventListener("hashchange", scheduleUpdate);
        };
    }, [sectionIds]);

    return (
        <nav
            aria-label={sectionsNavigationLabel}
            data-print-hidden=""
            className="hidden lg:sticky lg:top-10 lg:block lg:self-start"
        >
            <ul className="border-brand-border flex flex-col border-l text-sm leading-6">
                {links.map((link) => (
                    <li key={link.id}>
                        <a
                            href={`#${link.id}`}
                            aria-current={
                                link.id === activeId ? "location" : undefined
                            }
                            className={classNames(
                                "-ml-px block border-l-2 py-1 pl-4 transition-colors duration-100",
                                link.id === activeId
                                    ? "border-brand-primary text-brand-text"
                                    : "text-brand-muted hover:text-brand-text border-transparent"
                            )}
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

const sectionClasses =
    "border-brand-border mt-14 border-t pt-8 first:mt-0 first:border-t-0 first:pt-0";

const sectionHeadingClasses = "text-2xl leading-8 font-semibold text-balance";

const HomeTemplate = ({ meta, posts, children }: TemplateProps) => {
    const nodes = flattenChildren(children);
    const firstSectionIndex = nodes.findIndex((node) => isTag(node, "h2"));
    const heroNodes =
        firstSectionIndex === -1 ? nodes : nodes.slice(0, firstSectionIndex);
    const sectionNodes =
        firstSectionIndex === -1 ? [] : nodes.slice(firstSectionIndex);
    const hero = classifyHero(heroNodes);
    const sections = toSections(groupAtHeading(sectionNodes, "h2"));
    const recentPosts = posts.slice(0, recentPostLimit);
    const sectionLinks: SectionLink[] = [
        ...sections.map(({ id, label }) => ({ id, label })),
        ...(recentPosts.length
            ? [{ id: recentPostsId, label: recentPostsLabel }]
            : []),
    ];
    const hasSectionIndex = sectionLinks.length > 1;

    return (
        <div>
            <header className={railGridClasses}>
                {hero.portrait && <Portrait image={hero.portrait} />}
                <div className={railContentClasses}>
                    <h1
                        data-headline=""
                        className="max-w-4xl text-4xl leading-11 font-semibold text-balance md:text-5xl md:leading-13 md:tracking-tight"
                    >
                        {meta.title}
                    </h1>
                    {!!meta.description && (
                        <p className="text-brand-muted max-w-measure mt-5 text-lg leading-7 text-pretty md:text-xl md:leading-8">
                            {meta.description}
                        </p>
                    )}
                    {hero.metaLines.length > 0 && (
                        <div className="text-brand-muted [&_a]:text-brand-primary [&_a:hover]:text-brand-primaryHover mt-4 text-sm leading-6 [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-3 [&>p]:mt-0 [&>p+p]:mt-1">
                            {hero.metaLines}
                        </div>
                    )}
                    {hero.callsToAction}
                    {hero.extras.length > 0 && (
                        <Prose className="max-w-measure mt-6">
                            {hero.extras}
                        </Prose>
                    )}
                </div>
            </header>
            {(sections.length > 0 || recentPosts.length > 0) && (
                <div
                    className={`border-brand-border mt-12 border-t pt-10 sm:mt-14 sm:pt-12 ${railGridClasses}`}
                >
                    {hasSectionIndex && <SectionIndex links={sectionLinks} />}
                    <div className={railContentClasses}>
                        {sections.map((section) => (
                            <section
                                key={section.id}
                                id={section.id}
                                aria-labelledby={`${section.id}-heading`}
                                className={sectionClasses}
                            >
                                <h2
                                    id={`${section.id}-heading`}
                                    className={sectionHeadingClasses}
                                >
                                    {section.heading.props.children}
                                </h2>
                                <Prose className="[&>p]:max-w-measure mt-4">
                                    {section.body}
                                </Prose>
                            </section>
                        ))}
                        {recentPosts.length > 0 && (
                            <section
                                id={recentPostsId}
                                aria-labelledby={`${recentPostsId}-heading`}
                                data-print-hidden=""
                                className={sectionClasses}
                            >
                                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                                    <h2
                                        id={`${recentPostsId}-heading`}
                                        className={sectionHeadingClasses}
                                    >
                                        {recentPostsLabel}
                                    </h2>
                                    <Link
                                        href="/blog"
                                        className="text-brand-text hover:text-brand-primary text-sm font-medium transition-colors duration-100"
                                    >
                                        All posts
                                    </Link>
                                </div>
                                <PostList
                                    posts={recentPosts}
                                    postTitleTag="h3"
                                    className="mt-6"
                                />
                            </section>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HomeTemplate;
