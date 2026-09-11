import type { PostSummary, TemplateProps } from "nefantaris";
import { flattenChildren } from "../components/contentNodes";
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
    const hasBody = flattenChildren(children).length > 0;

    return (
        <div>
            <header className="max-w-3xl">
                <h1 className="text-3xl leading-[1.1] font-extrabold tracking-tight text-balance md:text-4xl">
                    {meta.title}
                </h1>
                {!!meta.description && (
                    <p className="text-brand-muted mt-5 max-w-2xl text-lg leading-8 text-pretty md:text-xl md:leading-9">
                        {meta.description}
                    </p>
                )}
                {hasBody && (
                    <Prose className="mt-6 max-w-2xl">{children}</Prose>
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
                            className="text-2xl font-bold tracking-tight tabular-nums"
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
                    No posts yet.
                </p>
            )}
        </div>
    );
};

export default BlogIndexTemplate;
