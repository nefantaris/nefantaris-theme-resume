import type { PostSummary, TemplateProps } from "nefantaris";
import { childNodes } from "../components/contentNodes";
import { postYear } from "../components/formatPostDate";
import PostList from "../components/PostList";
import Prose from "../components/Prose";
import { railContentClasses, railGridClasses } from "../components/railGrid";

type PostsByYear = { year: string; posts: PostSummary[] }[];

const groupPostsByYear = (posts: PostSummary[]): PostsByYear => {
    const groups: PostsByYear = [];
    for (const post of posts) {
        const year = postYear(post.date);
        const last = groups.at(-1);
        if (last && last.year === year) {
            last.posts.push(post);
        } else {
            groups.push({ year, posts: [post] });
        }
    }
    return groups;
};

const BlogIndexTemplate = ({ meta, posts, children }: TemplateProps) => {
    const postsByYear = groupPostsByYear(posts);
    const hasBody = childNodes(children).length > 0;

    return (
        <div>
            <header data-part="page-header" className="max-w-3xl">
                <h1 className="font-heading text-3xl text-balance md:text-4xl">
                    {meta.title}
                </h1>
                {!!meta.description && (
                    <p className="text-brand-muted max-w-measure mt-4 text-lg leading-7 text-pretty md:text-xl md:leading-8">
                        {meta.description}
                    </p>
                )}
                {hasBody && (
                    <Prose data-part="content" className="max-w-measure mt-6">
                        {children}
                    </Prose>
                )}
            </header>
            {postsByYear.length ? (
                postsByYear.map((group) => (
                    <section
                        key={group.year}
                        aria-labelledby={`posts-${group.year}`}
                        className={`border-brand-border mt-12 border-t pt-8 ${railGridClasses}`}
                    >
                        <h2
                            id={`posts-${group.year}`}
                            className="font-heading text-2xl leading-8 tabular-nums"
                        >
                            {group.year}
                        </h2>
                        <div className={`mt-5 lg:mt-1 ${railContentClasses}`}>
                            <PostList
                                posts={group.posts}
                                postTitleTag="h3"
                                dateFormat="monthDay"
                            />
                        </div>
                    </section>
                ))
            ) : (
                <p className="text-brand-muted border-brand-border mt-12 border-t pt-8">
                    No posts yet
                </p>
            )}
        </div>
    );
};

export default BlogIndexTemplate;
