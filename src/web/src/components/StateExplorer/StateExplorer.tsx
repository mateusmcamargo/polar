"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { VoteSeat } from "@polar/db";
import { BRAZILIAN_STATES, ofState, stateName } from "@/components/DeputySearch/brazilianStates";
import { NAV_FORWARD } from "@/components/PageTransition/PageTransition";
import { StateMap } from "@/components/StateMap/StateMap";
import { VoteBadge } from "@/components/VoteBadge/VoteBadge";
import { VoteHemicycle } from "@/components/VoteHemicycle/VoteHemicycle";
import { VOTE_CHOICE_ORDER, VOTE_CHOICE_WORDS } from "@/components/VoterList/voteChoices";
import styles from "./StateExplorer.module.scss";

const STATE_CODES = Object.keys(BRAZILIAN_STATES);

const dateFormat = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo" });

interface StateExplorerProps {
    seats: readonly VoteSeat[];
    // acronyms from the most to the least aligned to the government, as in the hemicycle of /deputados
    partyOrder: readonly string[];
    voteId: string;
    occurredAt: Date;
    // the proposition voted, such as "PLP 226/2025"
    voteName: string;
}

// the visitor picks a state on the map or by its abbreviation and sees how its deputies voted and where they sit
export function StateExplorer({ seats, partyOrder, voteId, occurredAt, voteName }: Readonly<StateExplorerProps>) {
    const [stateCode, setStateCode] = useState("");

    const countsByState = useMemo(() => {
        const counts: Record<string, number> = Object.fromEntries(STATE_CODES.map((code) => [code, 0]));
        for (const seat of seats) {
            counts[seat.stateCode] = (counts[seat.stateCode] ?? 0) + 1;
        }
        return counts;
    }, [seats]);
    const stateSeats = useMemo(() => seats.filter((seat) => seat.stateCode === stateCode), [seats, stateCode]);
    const litIds = useMemo(() => new Set(stateSeats.map((seat) => seat.deputyId)), [stateSeats]);
    const tally = VOTE_CHOICE_ORDER.map((choice) => ({ choice, count: stateSeats.filter((seat) => seat.choice === choice).length })).filter(
        ({ count }) => count > 0,
    );

    const voteText = `${voteName}, em ${dateFormat.format(occurredAt)}`;
    const deputiesText = `${stateSeats.length} ${stateSeats.length === 1 ? "deputado" : "deputados"}`;

    const tallyText = tally.map(({ choice, count }) => `${VOTE_CHOICE_WORDS[choice]} ${count}`).join(", ");

    function toggleState(code: string) {
        setStateCode(stateCode === code ? "" : code);
    }

    return (
        <div className={styles.explorer}>
            <div className={styles.picker}>
                <p className={styles.hint}>Toque no seu estado, no mapa ou na sigla:</p>
                <div className={styles.map}>
                    <StateMap
                        countsByState={countsByState}
                        selectedStateCode={stateCode}
                        legendTitle="Número de deputados de cada estado nesta votação, contando quem não votou"
                        onSelectState={toggleState}
                    />
                </div>
                {/* on phones the buttons of the states push the result off the screen, so a tap on the map answers here too */}
                <p className={styles.quickResult} aria-hidden="true">
                    {stateCode ? (
                        <>
                            <strong>{stateName(stateCode)}</strong>, {deputiesText}: {tallyText}.
                        </>
                    ) : (
                        "Nenhum estado escolhido ainda."
                    )}
                </p>
                <div className={styles.codes} role="group" aria-label="Estados">
                    {STATE_CODES.map((code) => (
                        <button
                            key={code}
                            type="button"
                            className={styles.code}
                            aria-pressed={stateCode === code}
                            aria-label={`${code}, ${stateName(code)}`}
                            title={stateName(code)}
                            onClick={() => toggleState(code)}
                        >
                            {code}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.result}>
                {/* one short sentence for screen readers, so a tap does not read the whole panel again */}
                <p className="visually-hidden" aria-live="polite">
                    {stateCode && `${stateName(stateCode)}, ${deputiesText}: ${tallyText}.`}
                </p>
                {stateCode ? (
                    <>
                        <div key={`${stateCode}-text`} className={styles.text}>
                            <h3 className={styles.name}>{stateName(stateCode)}</h3>
                            <p className={styles.lead}>
                                {voteText}. O voto de {deputiesText}:
                            </p>
                        </div>
                        {/* no key: the seats stay mounted from one state to the next and only change opacity */}
                        <div className={styles.drawing}>
                            <VoteHemicycle
                                seats={seats}
                                partyOrder={partyOrder}
                                litIds={litIds}
                                focusedId={null}
                                voteId={voteId}
                                occurredAt={occurredAt}
                                descriptionNote={`Estão acesas só as cadeiras dos deputados ${ofState(stateCode)}. Os votos deles estão na lista abaixo.`}
                            />
                        </div>
                        <ul key={`${stateCode}-tally`} className={styles.tally} aria-label={`Votos dos deputados ${ofState(stateCode)}`}>
                            {tally.map(({ choice, count }) => (
                                <li key={choice}>
                                    <VoteBadge choice={choice} size="small" />
                                    <strong>{count}</strong>
                                </li>
                            ))}
                        </ul>
                        <Link className={styles.link} href={`/deputados?estado=${stateCode}`} prefetch={false} transitionTypes={NAV_FORWARD}>
                            Ver os deputados: {stateName(stateCode)}
                        </Link>
                    </>
                ) : (
                    <div key="empty" className={`${styles.text} ${styles.still}`}>
                        <h3 className={styles.name}>Escolha um estado</h3>
                        <p className={styles.lead}>Aqui aparece como os deputados dele votaram: {voteText}.</p>
                    </div>
                )}
            </div>
        </div>
    );
}