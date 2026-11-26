import type { NotFoundProps } from "nefantaris";
import { Link } from "wouter";
import { railContentClasses, railGridClasses } from "../components/railGrid";

const NotFoundTemplate = ({ site }: NotFoundProps) => (
    <section className={railGridClasses}>
        <p className="text-brand-muted text-sm leading-6 tabular-nums">404</p>
        <div className={`max-w-measure mt-3 lg:mt-0 ${railContentClasses}`}>
            <h1 className="text-3xl font-semibold text-balance md:text-4xl">
                Page not found
            </h1>
            <p className="text-brand-muted mt-4 text-lg leading-7 text-pretty">
                There is no page at this address on {site.name}. It may have
                moved, or the link you followed may be out of date.
            </p>
            <Link
                href="/"
                className="text-brand-text hover:text-brand-primary mt-8 inline-flex items-center gap-2 font-medium transition-colors duration-100"
            >
                <span aria-hidden="true">←</span>
                Go to the home page
            </Link>
        </div>
    </section>
);

export default NotFoundTemplate;
