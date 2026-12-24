const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// a day without a time is read as noon in Brasília, so it never shifts to the day before
export function parseNewsDate(date: string): Date {
    return new Date(DAY_PATTERN.test(date) ? `${date}T12:00:00-03:00` : date);
}