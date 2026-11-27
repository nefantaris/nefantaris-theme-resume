import type { TemplateProps } from "nefantaris";
import { Link } from "wouter";
import PostDate from "../components/PostDate";
import Prose from "../components/Prose";
import { railContentClasses, railGridClasses } from "../components/railGrid";

const backLinkClasses =
    "text-brand-muted hover:text-brand-text inline-flex items-center gap-2 text-sm font-medium transition-colors duration-100";

const PostTemplate = ({ meta, children }: TemplateProps) => (
    <article className={`${railGridClasses} lg:grid-rows-[auto_auto_auto]`}>
        <div
            data-part="sidebar"
            className="lg:sticky lg:top-10 lg:col-start-1 lg:row-start-1 lg:self-start"
        >
            <Link href="/blog" className={backLinkClasses}>
                <span aria-hidden="true">←</span>
                All posts
            </Link>
            {!!meta.date && (
                <PostDate
                    date={meta.date}
                    className="text-brand-muted mt-6 block text-sm leading-6 tabular-nums"
                />
            )}
        </div>
        <header
            data-part="post-header"
            className={`max-w-measure mt-4 lg:mt-0 ${railContentClasses}`}
        >
            <h1 className="font-heading text-3xl text-balance md:text-4xl">
                {meta.title}
            </h1>
            {!!meta.description && (
                <p className="text-brand-muted mt-4 text-lg leading-7 text-pretty">
                    {meta.description}
                </p>
            )}
        </header>
        <div
            className={`border-brand-border max-w-measure mt-8 border-t pt-8 ${railContentClasses}`}
        >
            <Prose data-part="content">{children}</Prose>
        </div>
        <footer
            className={`border-brand-border max-w-measure mt-12 border-t pt-6 lg:hidden ${railContentClasses}`}
        >
            <Link href="/blog" className={backLinkClasses}>
                <span aria-hidden="true">←</span>
                All posts
            </Link>
        </footer>
    </article>
);

export default PostTemplate;
