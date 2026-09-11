import type { TemplateProps } from "nefantaris";
import Prose from "../components/Prose";
import { railContentClasses, railGridClasses } from "../components/railGrid";

const PageTemplate = ({ meta, children }: TemplateProps) => (
    <article className={railGridClasses}>
        <header className={`max-w-2xl ${railContentClasses}`}>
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
    </article>
);

export default PageTemplate;
