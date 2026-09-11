const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

export type PostDateFormat = "long" | "short" | "monthDay";

type DateParts = { year: string; monthIndex: number; day: number };

const parseDateParts = (date: string): DateParts | undefined => {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
    if (!match) {
        return undefined;
    }
    const [, year, month, day] = match;
    return { year, monthIndex: Number(month) - 1, day: Number(day) };
};

export const postYear = (date: string): string =>
    parseDateParts(date)?.year ?? date;

export const formatPostDate = (
    date: string,
    format: PostDateFormat
): string => {
    const parts = parseDateParts(date);
    const month = parts && monthNames[parts.monthIndex];
    if (!parts || !month) {
        return date;
    }
    const shortMonth = month.slice(0, 3);
    if (format === "long") {
        return `${month} ${parts.day}, ${parts.year}`;
    }
    if (format === "short") {
        return `${shortMonth} ${parts.day}, ${parts.year}`;
    }
    return `${shortMonth} ${parts.day}`;
};
