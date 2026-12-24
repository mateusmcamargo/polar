"use client";

import { useId, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NAV_FORWARD } from "@/components/PageTransition/PageTransition";
import { TRAIL_ICONS, type TrailIconName } from "@/components/SnakeTrail/trailIcons";
import styles from "./EraTrail.module.scss";

export interface TrailEra {
    // id of the era in RULER_GALLERY, without the "era-" prefix of the anchor
    id: string;
    name: string;
    years: string;
    icon: TrailIconName;
    people: readonly string[];
}

interface EraTrailProps {
    // oldest first
    eras: readonly TrailEra[];
}

// heights of the stops, in percent of the trail: they alternate, so the line winds
const HIGH_STOP = 30;
const LOW_STOP = 74;

interface Stop {
    x: number;
    y: number;
}

function layoutStops(count: number): Stop[] {
    return Array.from({ length: count }, (_, index) => ({
        x: count > 1 ? (index * 100) / (count - 1) : 0,
        y: index % 2 === 0 ? HIGH_STOP : LOW_STOP,
    }));
}

// path through the stops, with horizontal tangents so every turn is a smooth S
function windingPath(stops: readonly Stop[]): string {
    return stops
        .map((stop, index) => {
            const previous = stops[index - 1];
            if (!previous) {
                return `M${stop.x} ${stop.y}`;
            }
            const middle = (previous.x + stop.x) / 2;
            return `C${middle} ${previous.y} ${middle} ${stop.y} ${stop.x} ${stop.y}`;
        })
        .join(" ");
}

// the eras of the rulers gallery as a winding line of stops, from the oldest to the current one; a tap on a stop shows who governed
export function EraTrail({ eras }: Readonly<EraTrailProps>) {
    const [currentIndex, setCurrentIndex] = useState(0);
    // the panel comes in from the side the reader is moving to; it stays still until the first tap
    const [direction, setDirection] = useState<"forward" | "back" | null>(null);
    // an id used in url() cannot hold the colons of useId
    const clipId = `era-trail-${useId().replaceAll(":", "")}`;
    const current = eras[currentIndex];

    if (!current) {
        return null;
    }

    const stops = layoutStops(eras.length);
    const path = windingPath(stops);
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === eras.length - 1;
    const slideClass = direction === null ? undefined : direction === "forward" ? styles.fromRight : styles.fromLeft;

    function goTo(index: number) {
        if (index === currentIndex || index < 0 || index >= eras.length) {
            return;
        }
        setDirection(index > currentIndex ? "forward" : "back");
        setCurrentIndex(index);
    }

    return (
        <div className={styles.explorer}>
            <p className={styles.hint}>Toque numa parada da trilha:</p>
            <div className={styles.trail} role="group" aria-label="Épocas, da mais antiga à atual" data-reveal="rise">
                <svg className={styles.line} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <clipPath id={clipId}>
                        <rect className={styles.progress} width="100" height="100" style={{ transform: `scaleX(${(stops[currentIndex]?.x ?? 0) / 100})` }} />
                    </clipPath>
                    <path className={styles.track} d={path} />
                    <path className={styles.fill} d={path} clipPath={`url(#${clipId})`} />
                </svg>
                {eras.map((era, index) => {
                    const Icon = TRAIL_ICONS[era.icon];
                    return (
                        <button
                            key={era.id}
                            type="button"
                            className={index < currentIndex ? `${styles.stop} ${styles.passed}` : styles.stop}
                            style={{ "--stop-x": (stops[index]?.x ?? 0) / 100, "--stop-y": `${stops[index]?.y ?? 0}%` } as CSSProperties}
                            aria-pressed={index === currentIndex}
                            aria-label={`${era.name}, ${era.years}`}
                            onClick={() => goTo(index)}
                        >
                            <Icon aria-hidden="true" />
                        </button>
                    );
                })}
            </div>
            {/* aria-disabled instead of disabled, so the focus is not lost at the two ends of the trail; above the panel, whose height changes with
                the number of people, so the buttons never move */}
            <div className={styles.steps}>
                <button type="button" className={styles.step} aria-disabled={isFirst} onClick={() => goTo(currentIndex - 1)}>
                    <ArrowLeft aria-hidden="true" />
                    Voltar
                </button>
                <button type="button" className={styles.step} aria-disabled={isLast} onClick={() => goTo(currentIndex + 1)}>
                    Avançar
                    <ArrowRight aria-hidden="true" />
                </button>
            </div>
            <div className={styles.panel}>
                {/* only the name and the years are announced: some eras have more than ten people */}
                <div aria-live="polite">
                    <div key={current.id} className={slideClass}>
                        <h3 className={styles.name}>{current.name}</h3>
                        <p className={styles.years}>{current.years}</p>
                    </div>
                </div>
                <div key={current.id} className={slideClass}>
                    <ul className={styles.people} aria-label="Quem governou">
                        {current.people.map((person) => (
                            <li key={person}>{person}</li>
                        ))}
                    </ul>
                    <Link className={styles.galleryLink} href={`/governantes#era-${current.id}`} prefetch={false} transitionTypes={NAV_FORWARD}>
                        Ver na galeria<span className="visually-hidden">: {current.name}</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}