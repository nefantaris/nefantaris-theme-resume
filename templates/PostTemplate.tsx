import type { TemplateProps } from "nefantaris";
import { Link } from "wouter";
import PostDate from "../components/PostDate";
import Prose from "../components/Prose";
import { railContentClasses, railGridClasses } from "../components/railGrid";

const backLinkClasses =
    "text-brand-muted hover:text-brand-text inline-flex items-center gap-2 text-sm font-medium transition-colors duration-100";

const PostTemplate = ({ meta, children }: TemplateProps) => (
    <article className={`${railGridClasses} lg:grid-rows-[auto_auto_auto]`}>
        <div className="lg:sticky lg:top-10 lg:col-start-1 lg:row-start-1 lg:self-start">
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
        <header className={`mt-4 max-w-2xl lg:mt-0 ${railContentClasses}`}>
            <h1 className="text-3xl leading-[1.1] font-extrabold tracking-tight text-balance md:text-4xl">
                {meta.title}
            </h1>
            {!!meta.description && (
                <p className="text-brand-muted mt-4 text-lg leading-8 text-pretty">
                    {meta.description}
                </p>
            )}
        </header>
        <div
            className={`border-brand-border mt-8 max-w-2xl border-t pt-8 ${railContentClasses}`}
        >
            <Prose>{children}</Prose>
        </div>
        <footer
            className={`border-brand-border mt-12 max-w-2xl border-t pt-6 lg:hidden ${railContentClasses}`}
        >
            <Link href="/blog" className={backLinkClasses}>
                <span aria-hidden="true">←</span>
                All posts
            </Link>
        </footer>
    </article>
);

export default PostTemplate;
