import { getVoteDetail, listPlenaryVoteGroups, type PropositionSummary, type VoteSeat } from "@polar/db";
import { RULER_GALLERY } from "@polar/db/rulers";
import { loadPartyOrder } from "@/app/votacoes/[id]/voteData";
import type { TrailEra } from "@/components/EraTrail/EraTrail";
import { buildNewsItems, FIRST_ROUND_NOTE, voteHeadline, type NewsItem } from "@/components/NewsFeed/newsItems";
import { classifyVote } from "@/components/RecentVotes/voteKinds";
import { ERA_ICONS } from "./governantes/eraIcons";

// cards of news on the page; the filter needs this many of each kind
export const VISIBLE_NEWS = 3;

export interface FeaturedVote {
    id: string;
    occurredAt: Date;
    // "Câmara aprova Projeto de Lei Complementar (PLP) 226/2025", the same sentence as in the news
    headline: string;
    // only for an approved first round, which is not the final decision
    roundNote: string | null;
    proposition: PropositionSummary;
    seats: VoteSeat[];
    partyOrder: string[];
    sourceUrl: string;
    collectedAt: Date;
}

export interface HomeData {
    // null while the database has no main text vote
    featuredVote: FeaturedVote | null;
    news: NewsItem[];
    votesCollectedAt: Date | null;
}

// the featured vote is never a choice: it is always the most recent nominal vote of a main text (DESIGN.md, "Home page")
export async function loadHomeData(): Promise<HomeData> {
    const { groups, collectedAt } = await listPlenaryVoteGroups();
    const latest = groups
        .flatMap(({ proposition, votes }) => (proposition ? votes.map((vote) => ({ proposition, vote })) : []))
        .filter(({ vote }) => classifyVote(vote.description, vote.approved).isMainText)
        .reduce<{ proposition: PropositionSummary; vote: (typeof groups)[number]["votes"][number] } | null>(
            (newest, candidate) => (!newest || candidate.vote.occurredAt > newest.vote.occurredAt ? candidate : newest),
            null,
        );
    const news = buildNewsItems(groups, VISIBLE_NEWS);
    if (!latest) {
        return { featuredVote: null, news, votesCollectedAt: collectedAt };
    }

    const [detail, partyOrder] = await Promise.all([getVoteDetail(latest.vote.id), loadPartyOrder()]);
    if (!detail) {
        return { featuredVote: null, news, votesCollectedAt: collectedAt };
    }
    const kind = classifyVote(latest.vote.description, latest.vote.approved);
    return {
        featuredVote: {
            id: detail.id,
            occurredAt: detail.occurredAt,
            headline: voteHeadline(latest.proposition, latest.vote, kind),
            roundNote: kind.round === 1 && /^aprovad/i.test(kind.result) ? FIRST_ROUND_NOTE : null,
            proposition: latest.proposition,
            // the drawings do not show photos, and 515 addresses would weigh on the first screen of a phone
            seats: detail.seats.map((seat) => ({ ...seat, photoUrl: null })),
            partyOrder,
            sourceUrl: detail.sourceUrl,
            collectedAt: detail.collectedAt,
        },
        news,
        votesCollectedAt: collectedAt,
    };
}

// the gallery goes back in time, the trail goes forward
export const TRAIL_ERAS: readonly TrailEra[] = RULER_GALLERY.map((era) => ({
    id: era.id,
    name: era.name,
    years: era.years,
    icon: ERA_ICONS[era.id] ?? "flag",
    people: era.people.map((person) => person.name).reverse(),
})).reverse();