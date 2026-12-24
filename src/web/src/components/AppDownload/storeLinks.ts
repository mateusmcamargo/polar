export interface StoreLinks {
    appStore: string | null;
    googlePlay: string | null;
}

// null while the app is not in the store; the first link filled here changes AppDownload from "em breve" to the download links
export const STORE_LINKS: StoreLinks = {
    appStore: null,
    googlePlay: null,
};