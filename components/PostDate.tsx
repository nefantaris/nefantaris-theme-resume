import { formatPostDate, type PostDateFormat } from "./formatPostDate";

type PostDateProps = {
    date: string;
    className: string;
    format?: PostDateFormat;
};

const PostDate = ({ date, className, format = "long" }: PostDateProps) => (
    <time dateTime={date} className={className}>
        {formatPostDate(date, format)}
    </time>
);

export default PostDate;
