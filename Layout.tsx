import type { LayoutProps, NavItem } from "nefantaris";
import { Link } from "wouter";
import classNames from "./classNames";
import ModeSwitch from "./components/ModeSwitch";

const currentYear = new Date().getFullYear();

const mainNavigationLabel = "Main navigation";

const isCurrentPath = (href: string, currentPath: string): boolean =>
    href === "/" ? currentPath === "/" : currentPath.startsWith(href);

const isWithinBranch = (item: NavItem, currentPath: string): boolean =>
    isCurrentPath(item.href, currentPath) ||
    (item.children ?? []).some((child) =>
        isCurrentPath(child.href, currentPath)
    );

type NavLinkProps = {
    item: NavItem;
    currentPath: string;
    isActive: boolean;
    className: string;
    activeClassName: string;
};

const NavLink = ({
    item,
    currentPath,
    isActive,
    className,
    activeClassName,
}: NavLinkProps) => (
    <Link
        href={item.href}
        aria-current={item.href === currentPath ? "page" : undefined}
        className={classNames(
            "transition-colors duration-100",
            className,
            isActive
                ? activeClassName
                : "text-brand-muted hover:text-brand-text"
        )}
    >
        {item.label}
    </Link>
);

type PrimaryNavProps = {
    nav: NavItem[];
    currentPath: string;
};

const PrimaryNav = ({ nav, currentPath }: PrimaryNavProps) => (
    <nav aria-label={mainNavigationLabel} data-part="nav" data-print-hidden="">
        <ul className="flex flex-wrap items-center gap-x-5 sm:gap-x-6">
            {nav.map((item) => (
                <li key={item.href}>
                    <NavLink
                        item={item}
                        currentPath={currentPath}
                        isActive={isWithinBranch(item, currentPath)}
                        className="inline-block py-1 text-sm font-medium"
                        activeClassName="text-brand-text decoration-brand-primary underline decoration-2 underline-offset-8"
                    />
                </li>
            ))}
        </ul>
    </nav>
);

type SectionNavProps = {
    branch: NavItem;
    items: NavItem[];
    currentPath: string;
};

const SectionNav = ({ branch, items, currentPath }: SectionNavProps) => (
    <div
        data-part="subnav"
        data-print-hidden=""
        className="border-brand-border bg-brand-surface border-t"
    >
        <nav
            aria-label={`${branch.label} section`}
            className="max-w-page mx-auto px-4 sm:px-6"
        >
            <ul className="flex flex-wrap items-center gap-x-6">
                {items.map((child) => (
                    <li key={child.href}>
                        <NavLink
                            item={child}
                            currentPath={currentPath}
                            isActive={isCurrentPath(child.href, currentPath)}
                            className="inline-block py-2.5 text-sm"
                            activeClassName="text-brand-text font-semibold"
                        />
                    </li>
                ))}
            </ul>
        </nav>
    </div>
);

const Layout = ({
    site,
    nav,
    currentPath,
    template,
    modes,
    children,
}: LayoutProps) => {
    const activeBranch = nav.find(
        (item) => !!item.children?.length && isWithinBranch(item, currentPath)
    );

    return (
        <div
            data-template={template}
            className="bg-brand-background text-brand-text flex min-h-screen flex-col antialiased"
        >
            <a
                href="#main-content"
                className="bg-brand-primary text-brand-onPrimary sr-only z-50 rounded-md px-4 py-2 font-medium focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
            >
                Skip to main content
            </a>
            <header
                data-part="site-header"
                className="border-brand-border border-b"
            >
                <div className="max-w-page mx-auto flex min-h-16 flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3 sm:px-6">
                    <Link
                        href="/"
                        data-part="site-name"
                        data-site-name=""
                        className="hover:text-brand-primary font-heading text-base transition-colors duration-100"
                    >
                        {site.name}
                    </Link>
                    <div className="flex items-center gap-x-3 sm:gap-x-5">
                        {!!nav.length && (
                            <PrimaryNav nav={nav} currentPath={currentPath} />
                        )}
                        <ModeSwitch modes={modes} />
                    </div>
                </div>
                {!!activeBranch?.children?.length && (
                    <SectionNav
                        branch={activeBranch}
                        items={activeBranch.children}
                        currentPath={currentPath}
                    />
                )}
            </header>
            <main
                id="main-content"
                data-part="main"
                className="max-w-page mx-auto w-full grow px-4 py-10 sm:px-6 sm:py-14"
            >
                {children}
            </main>
            <footer
                data-part="site-footer"
                data-print-hidden=""
                className="border-brand-border border-t"
            >
                <div className="text-brand-muted max-w-page mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-8 text-sm sm:px-6">
                    <p className="tabular-nums">
                        © {currentYear} {site.name}
                    </p>
                    <p>
                        Built with{" "}
                        <a
                            href="https://nefantaris.com"
                            className="text-brand-text hover:text-brand-primary font-medium transition-colors duration-100"
                        >
                            Nefantaris
                        </a>
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
