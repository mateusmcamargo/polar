// news about polar itself, written by hand, newest first; the facts of the Câmara come from the votes, never from here
export interface PolarNews {
    id: string;
    // yyyy-mm-dd, the day in Brasília
    publishedOn: string;
    title: string;
    text: string;
    // page of the site that shows the news
    href: string;
}

export const POLAR_NEWS: readonly PolarNews[] = [
    {
        id: "site-no-ar",
        publishedOn: "2026-12-23",
        title: "O polar está no ar",
        text: "Agora qualquer pessoa pode ver como os deputados federais votam e como usam o dinheiro público.",
        href: "/deputados",
    },
];