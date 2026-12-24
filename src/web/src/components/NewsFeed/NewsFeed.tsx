"use client";

import { useState } from "react";
import Link from "next/link";
import { LinkPending } from "@/components/LinkPending/LinkPending";
import { NAV_FORWARD } from "@/components/PageTransition/PageTransition";
import { parseNewsDate } from "./newsDate";
import type { NewsItem } from "./newsItems";
import styles from "./NewsFeed.module.scss";

type NewsFilter = "all" | NewsItem["kind"];

const KIND_LABELS: Readonly<Record<NewsItem["kind"], string>> = { camara: "Na Câmara", polar: "No polar" };

const FILTERS: readonly { value: NewsFilter; label: string }[] = [
    { value: "all", label: "Todas" },
    { value: "camara", label: KIND_LABELS.camara },
    { value: "polar", label: KIND_LABELS.polar },
];

const EMPTY_TEXTS: Readonly<Record<NewsFilter, string>> = {
    all: "Ainda não há novidades.",
    camara: "Ainda não há novidades da Câmara.",
    polar: "Ainda não há novidades do polar.",
};

const newsDateFormat = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric" });

interface NewsFeedProps {
    // newest first
    items: readonly NewsItem[];
    // how many show at a time in each filter, all of them when it is missing
    visibleCount?: number;
}

export function NewsFeed({ items, visibleCount }: Readonly<NewsFeedProps>) {
    const [filter, setFilter] = useState<NewsFilter>("all");
    const shown = items.filter((item) => filter === "all" || item.kind === filter).slice(0, visibleCount);

    return (
        <div className={styles.feed}>
            <div className={styles.filters} role="group" aria-label="Mostrar novidades">
                {FILTERS.map((option) => (
                    <button key={option.value} type="button" className={styles.filter} aria-pressed={option.value === filter} onClick={() => setFilter(option.value)}>
                        {option.label}
                    </button>
                ))}
            </div>
            <p className="visually-hidden" aria-live="polite">
                {shown.length > 0 && `${FILTERS.find((option) => option.value === filter)?.label}: ${shown.length} ${shown.length === 1 ? "novidade" : "novidades"} na lista.`}
                {shown.length === 0 && EMPTY_TEXTS[filter]}
            </p>
            {shown.length > 0 ? (
                // the key rebuilds the list on each filter, so the entry of the cards plays again
                <ul key={filter} className={styles.list}>
                    {shown.map((item) => (
                        <li key={item.id} className={styles.item} data-reveal="rise">
                            <Link className={styles.card} href={item.href} prefetch={false} transitionTypes={NAV_FORWARD}>
                                <span className={styles.kind}>{KIND_LABELS[item.kind]}</span>
                                <h3 className={styles.title}>{item.title}</h3>
                                <p className={styles.text}>{item.text}</p>
                                <time className={styles.date} dateTime={item.date}>
                                    {newsDateFormat.format(parseNewsDate(item.date))}
                                </time>
                                <LinkPending />
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p key={filter} className={styles.empty} data-reveal="rise">
                    {EMPTY_TEXTS[filter]}
                </p>
            )}
        </div>
    );
}