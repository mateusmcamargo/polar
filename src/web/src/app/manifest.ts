import type { MetadataRoute } from "next";

// the site can be installed: phones and computers take the name and the icons from here (iOS uses apple-icon.png). minimal-ui keeps
// the back and reload buttons, which the pages count on
export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "polar",
        short_name: "polar",
        description: "Votações, presença e gastos dos deputados federais, de forma clara e direta, com dados públicos oficiais.",
        lang: "pt-BR",
        start_url: "/",
        display: "minimal-ui",
        background_color: "#F3F2EF",
        theme_color: "#F3F2EF",
        icons: [
            { src: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
            { src: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
            { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
            { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
            { src: "/icons/icon-monochrome-512.png", sizes: "512x512", type: "image/png", purpose: "monochrome" },
        ],
    };
}