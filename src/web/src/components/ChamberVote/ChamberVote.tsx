"use client";

import { useMemo, useState } from "react";
import type { VoteSeat } from "@polar/db";
import { PARTY_COLORS } from "@polar/db/party-colors";
import { NO_PARTY_ACRONYM, partyLabel } from "@/components/Hemicycle/chamberParties";
import { TwoRowSlider } from "@/components/TwoRowSlider/TwoRowSlider";
import { VoteBadge } from "@/components/VoteBadge/VoteBadge";
import { orderSeats, VoteHemicycle, type SeatColorMode } from "@/components/VoteHemicycle/VoteHemicycle";
import { choiceVerb, VOTE_CHOICE_ORDER, VOTE_CHOICE_WORDS } from "@/components/VoterList/voteChoices";
import styles from "./ChamberVote.module.scss";

const COLOR_MODES: readonly { mode: SeatColorMode; label: string }[] = [
    { mode: "vote", label: "Cor por voto" },
    { mode: "party", label: "Cor por partido" },
];

// short version of the dictionary entry, for the votes whose name does not explain itself
const CHOICE_MEANINGS: Readonly<Record<string, string>> = {
    ABSTENTION: "Abstenção é participar da votação sem ser a favor nem contra.",
    OBSTRUCTION: "Obstrução é uma forma de tentar atrasar ou impedir a votação.",
    ARTICLE_17: "Quem preside a sessão comanda a reunião e, em regra, não vota.",
};

function deputiesLabel(count: number): string {
    return `${count} ${count === 1 ? "deputado" : "deputados"}`;
}

function countByChoice(seats: readonly VoteSeat[]) {
    return VOTE_CHOICE_ORDER.map((choice) => ({ choice, count: seats.filter((seat) => seat.choice === choice).length })).filter(({ count }) => count > 0);
}

interface ChamberVoteProps {
    seats: readonly VoteSeat[];
    // acronyms from the most to the least aligned to the government, as in the hemicycle of /deputados
    partyOrder: readonly string[];
    voteId: string;
    occurredAt: Date;
}

// one vote drawn on the seats of the chamber: the buttons choose the color of the seats and light one vote or one party
export function ChamberVote({ seats, partyOrder, voteId, occurredAt }: Readonly<ChamberVoteProps>) {
    const [colorMode, setColorMode] = useState<SeatColorMode>("vote");
    // a choice or a party acronym, according to the color mode; empty when every seat is lit
    const [selected, setSelected] = useState("");
    // the slide belongs to what changes after a tap, so nothing slides when the page opens
    const [hasChanged, setHasChanged] = useState(false);
    const slide = hasChanged ? ` ${styles.changed}` : "";

    const choices = useMemo(() => countByChoice(seats), [seats]);
    const parties = useMemo(
        () => orderSeats(seats, partyOrder).map((partySeats) => ({ acronym: partySeats[0]?.partyAcronym ?? NO_PARTY_ACRONYM, count: partySeats.length })),
        [seats, partyOrder],
    );
    const litSeats = useMemo(
        () =>
            selected === ""
                ? null
                : seats.filter((seat) => (colorMode === "vote" ? seat.choice : (seat.partyAcronym ?? NO_PARTY_ACRONYM)) === selected),
        [seats, colorMode, selected],
    );
    const litIds = useMemo(() => (litSeats ? new Set(litSeats.map((seat) => seat.deputyId)) : null), [litSeats]);

    function selectMode(mode: SeatColorMode) {
        setHasChanged(true);
        setColorMode(mode);
        setSelected("");
    }

    function toggle(value: string) {
        setHasChanged(true);
        setSelected(selected === value ? "" : value);
    }

    let sentence = `Cada quadrado é um deputado. São ${seats.length}: quem estava no cargo nesse dia ou votou.`;
    if (litSeats && colorMode === "vote") {
        sentence = `${litSeats.length} de ${seats.length} deputados ${choiceVerb(selected, litSeats.length)}. ${CHOICE_MEANINGS[selected] ?? ""}`.trim();
    } else if (litSeats) {
        const votes = countByChoice(litSeats).map(({ choice, count }) => `${VOTE_CHOICE_WORDS[choice]} ${count}`);
        sentence = `${partyLabel(selected)}, ${deputiesLabel(litSeats.length)}: ${votes.join(", ")}.`;
    }

    return (
        <div className={styles.chamber}>
            <div className={styles.modes} role="group" aria-label="Cor das cadeiras">
                {COLOR_MODES.map(({ mode, label }) => (
                    <button key={mode} type="button" className={styles.mode} aria-pressed={colorMode === mode} onClick={() => selectMode(mode)}>
                        {label}
                    </button>
                ))}
            </div>

            <VoteHemicycle
                seats={seats}
                partyOrder={partyOrder}
                litIds={litIds}
                focusedId={null}
                voteId={voteId}
                occurredAt={occurredAt}
                colorMode={colorMode}
                descriptionNote={`Os botões abaixo mostram os mesmos números e acendem as cadeiras de cada ${colorMode === "vote" ? "voto" : "partido"}.`}
                hasEntry
            />

            <div key={colorMode} className={`${styles.filters}${slide}`}>
                {colorMode === "vote" ? (
                    <>
                        <p className={styles.hint}>Toque num voto para acender as cadeiras:</p>
                        <ul className={styles.choices} aria-label="Votos">
                            {choices.map(({ choice, count }) => (
                                <li key={choice}>
                                    <button type="button" className={styles.choice} aria-pressed={selected === choice} onClick={() => toggle(choice)}>
                                        <VoteBadge choice={choice} size="fill" />
                                        <span className={styles.choiceCount}>{count}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </>
                ) : (
                    <>
                        <p className={styles.hint}>
                            Toque num partido para acender as cadeiras. <span className={styles.dragHint}>Arraste para o lado para ver todos:</span>
                        </p>
                        <TwoRowSlider label="Partidos" remeasureOn={parties}>
                            {parties.map(({ acronym, count }) => (
                                <li key={acronym}>
                                    <button type="button" className={styles.party} aria-pressed={selected === acronym} onClick={() => toggle(acronym)}>
                                        <span className={styles.swatch} style={{ background: PARTY_COLORS[acronym]?.color ?? "var(--color-fg-3)" }} />
                                        {partyLabel(acronym)}
                                        <span className={styles.partyCount}>{count}</span>
                                    </button>
                                </li>
                            ))}
                        </TwoRowSlider>
                    </>
                )}
            </div>

            <p aria-live="polite">
                <span key={sentence} className={`${styles.sentence}${slide}`}>
                    {sentence}
                </span>
            </p>
        </div>
    );
}