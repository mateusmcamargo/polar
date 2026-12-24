import type { PlenaryVote, PlenaryVoteGroup, PropositionSummary } from "@polar/db";
import { POLAR_NEWS } from "@polar/db/news";
import { PROPOSITION_TYPE_NAMES } from "@/components/RecentVotes/propositionTypes";
import { classifyVote, type VoteKind } from "@/components/RecentVotes/voteKinds";
import { parseNewsDate } from "./newsDate";

export interface NewsItem {
    id: string;
    kind: "camara" | "polar";
    title: string;
    text: string;
    // iso date, with the time for a vote and only the day (yyyy-mm-dd) for news of polar
    date: string;
    href: string;
}

const SUMMARY_LENGTH = 140;
// "Rejeitado o Substitutivo ao Projeto de Lei": only that version of the text fell, the proposition may still be approved
const REJECTED_VERSION_PATTERN = /^rejeitad[oa]s?(?:, [^,]+)*,? (?:o|a|os|as) (?:substitutivo|subemenda)/i;

function shortenSummary(summary: string): string {
    const text = summary.replace(/\s+/g, " ").trim();
    if (text.length <= SUMMARY_LENGTH) {
        return text;
    }
    // one more character than the limit, so a word that ends exactly there is kept
    const start = text.slice(0, SUMMARY_LENGTH + 1);
    const lastSpace = start.lastIndexOf(" ");
    return `${start.slice(0, lastSpace > 0 ? lastSpace : SUMMARY_LENGTH).replace(/[\s,;:.]+$/, "")}…`;
}

export const FIRST_ROUND_NOTE = "O 1º turno não é a decisão final: a proposta precisa passar por dois turnos de votação.";

// "Câmara aprova" says who decided: the proposition may still go to the Senate. The active voice also avoids the gender of
// the voted document, which can differ from the one of the proposition ("Aprovada a Subemenda ao Projeto de Lei")
export function voteHeadline(proposition: PropositionSummary, vote: PlenaryVote, kind: VoteKind): string {
    const typeName = PROPOSITION_TYPE_NAMES[proposition.typeCode];
    const name = `${typeName ? `${typeName} (${proposition.typeCode})` : proposition.typeCode} ${proposition.number}/${proposition.year}`;
    const round = kind.round ? ` em ${kind.round}º turno` : "";

    if (REJECTED_VERSION_PATTERN.test(vote.description)) {
        return `Câmara rejeita uma versão do texto: ${name}${round}`;
    }
    if (/^aprovad/i.test(kind.result)) {
        return `Câmara aprova ${name}${round}`;
    }
    if (/^rejeitad/i.test(kind.result)) {
        return `Câmara rejeita ${name}${round}`;
    }
    return `Câmara vota ${name}${round}`;
}

function textOf(proposition: PropositionSummary, vote: PlenaryVote, kind: VoteKind): string {
    const { yes, no } = vote.counts;
    const sentences: string[] = [];
    if (yes + no > 0) {
        sentences.push(`${yes} ${yes === 1 ? "voto" : "votos"} Sim e ${no} ${no === 1 ? "voto" : "votos"} Não.`);
    }
    if (kind.result.startsWith("Resultado não informado")) {
        sentences.push("Resultado não informado.");
    }
    if (kind.round === 1 && /^aprovad/i.test(kind.result)) {
        sentences.push(FIRST_ROUND_NOTE);
    }
    sentences.push(shortenSummary(proposition.summary));
    return sentences.filter(Boolean).join(" ");
}

function chamberNewsOf({ proposition, votes }: PlenaryVoteGroup): NewsItem[] {
    if (!proposition) {
        return [];
    }
    // the votes of a group come newest first
    for (const vote of votes) {
        const kind = classifyVote(vote.description, vote.approved);
        if (kind.isMainText) {
            return [
                {
                    id: `camara-${vote.id}`,
                    kind: "camara",
                    title: voteHeadline(proposition, vote, kind),
                    text: textOf(proposition, vote, kind),
                    date: vote.occurredAt.toISOString(),
                    href: `/propostas/${proposition.id}`,
                },
            ];
        }
    }
    return [];
}

function newestFirst(first: NewsItem, second: NewsItem): number {
    return parseNewsDate(second.date).getTime() - parseNewsDate(first.date).getTime();
}

// News of the Câmara follow a fixed rule, with no one choosing them: the most recent vote on the main text of each
// proposition. Both kinds are merged, newest first, with up to limitPerKind of each
export function buildNewsItems(groups: readonly PlenaryVoteGroup[], limitPerKind: number): NewsItem[] {
    const chamberNews = groups.flatMap(chamberNewsOf).sort(newestFirst).slice(0, limitPerKind);
    const polarNews = POLAR_NEWS.map(
        (news): NewsItem => ({ id: `polar-${news.id}`, kind: "polar", title: news.title, text: news.text, date: news.publishedOn, href: news.href }),
    )
        .sort(newestFirst)
        .slice(0, limitPerKind);
    return [...chamberNews, ...polarNews].sort(newestFirst);
}