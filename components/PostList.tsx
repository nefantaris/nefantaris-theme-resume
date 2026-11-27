import type { PostSummary } from "nefantaris";
import { Link } from "wouter";
import classNames from "../classNames";
import PostDate from "./PostDate";
import type { PostDateFormat } from "./formatPostDate";

type PostListProps = {
    posts: PostSummary[];
    postTitleTag: "h2" | "h3";
    dateFormat?: PostDateFormat;
    className?: string;
};

const PostList = ({
    posts,
    postTitleTag,
    dateFormat = "short",
    className,
}: PostListProps) => {
    const PostTitleTag = postTitleTag;

    return (
        <ul
            data-part="post-list"
            className={classNames("divide-brand-border divide-y", className)}
        >
            {posts.map((post) => (
                <li key={post.route} className="py-5 first:pt-0 last:pb-0">
                    <article className="sm:grid sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-x-6">
                        <PostDate
                            date={post.date}
                            format={dateFormat}
                            className="text-brand-muted block text-sm leading-7 tabular-nums"
                        />
                        <div>
                            <PostTitleTag className="font-heading text-lg leading-7 text-balance">
                                <Link
                                    href={post.route}
                                    className="hover:text-brand-primary transition-colors duration-100"
                                >
                                    {post.title}
                                </Link>
                            </PostTitleTag>
                            {!!post.description && (
                                <p className="text-brand-muted mt-1 leading-7 text-pretty">
                                    {post.description}
                                </p>
                            )}
                        </div>
                    </article>
                </li>
            ))}
        </ul>
    );
};

export default PostList;
