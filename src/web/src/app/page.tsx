import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, Landmark, MapPin, type LucideIcon } from "lucide-react";
import { AppDownload } from "@/components/AppDownload/AppDownload";
import { ChamberVote } from "@/components/ChamberVote/ChamberVote";
import { CommonQuestions } from "@/components/CommonQuestions/CommonQuestions";
import { DataGate } from "@/components/DebugDataToggle/DataGate";
import { EraTrail } from "@/components/EraTrail/EraTrail";
import { GlossaryText } from "@/components/GlossaryText/GlossaryText";
import { ListenButton } from "@/components/ListenButton/ListenButton";
import { NewsFeed } from "@/components/NewsFeed/NewsFeed";
import { PageSection } from "@/components/PageSection/PageSection";
import { NAV_FORWARD, PageTransition } from "@/components/PageTransition/PageTransition";
import { PROPOSITION_TYPE_NAMES } from "@/components/RecentVotes/propositionTypes";
import { SkeletonRows } from "@/components/Skeleton/Skeleton";
import { SourceNote } from "@/components/SourceNote/SourceNote";
import { StateExplorer } from "@/components/StateExplorer/StateExplorer";
import { VoteHemicycleSkeleton } from "@/components/VoteHemicycle/VoteHemicycle";
import { WordQuiz } from "@/components/WordQuiz/WordQuiz";
import { loadHomeData, TRAIL_ERAS, VISIBLE_NEWS, type FeaturedVote } from "./homeData";
import styles from "./page.module.scss";

// every ingestion runs at most once a day, and runs mark the pages stale through /api/revalidate
export const revalidate = 86400;

const DADOS_ABERTOS_URL = "https://dadosabertos.camara.leg.br/";
const TITLE = "Veja como seu deputado vota e usa o dinheiro público";
const LEAD = "Procure pelo nome ou pelo estado. Os dados da Câmara têm o link da fonte e a data da coleta.";

export const metadata: Metadata = {
    title: { absolute: "polar: veja como seu deputado vota e usa o dinheiro público" },
    description: "Votos, gastos e presença dos deputados federais, de graça, com dados oficiais da Câmara, a fonte e a data de cada número.",
    alternates: { canonical: "/" },
};

const dateFormat = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo" });

const DISCOVERIES = [
    { title: "Como votou", text: "O voto em cada proposta e a [[orientacao|orientação]] do partido." },
    { title: "Pra onde foi o dinheiro", text: "Os gastos da cota parlamentar (dinheiro para as despesas do mandato), com o comprovante quando a Câmara publica." },
    { title: "Se foi às votações", text: "Em quantos dias de votação no [[plenario|plenário]] esteve presente. E em quantas reuniões de comissão (grupo de deputados que estuda um assunto)." },
] as const;

const STEPS = [
    { title: "Ache o deputado", text: "Toque no seu estado ou digite o nome. Pode ser só uma parte, sem acento." },
    { title: "Abra o perfil", text: "Veja os votos, os gastos e a presença. Escolha o ano." },
    { title: "Confira na fonte", text: "Toque no link da fonte para ver de onde o dado veio." },
] as const;

interface Shortcut {
    href: string;
    title: string;
    text: string;
    icon: LucideIcon;
}

const SHORTCUTS: readonly Shortcut[] = [
    { href: "/governantes", title: "Governantes", text: "Quem governou o Brasil desde 1808.", icon: Landmark },
    { href: "/marcos", title: "Marcos", text: "A história da Usina de Itaipu, uma grande obra do país.", icon: MapPin },
    { href: "/glossario", title: "Dicionário", text: "As palavras difíceis da política, explicadas.", icon: BookOpen },
];

function FindDeputyButton() {
    return (
        <Link href="/deputados" prefetch={false} className={styles.mainButton} transitionTypes={NAV_FORWARD}>
            Encontrar meu deputado
            <ArrowRight aria-hidden="true" />
        </Link>
    );
}

function voteName({ proposition }: FeaturedVote): string {
    return `${proposition.typeCode} ${proposition.number}/${proposition.year}`;
}

function FeaturedVotePanel({ vote }: Readonly<{ vote: FeaturedVote }>) {
    const { proposition } = vote;
    return (
        <article className={styles.vote} aria-labelledby="featured-vote-title">
            <p className={styles.voteDate}>
                <GlossaryText text="Última votação de um [[texto-principal|texto principal]]" /> (a proposta em si, antes das partes votadas separadamente), em {dateFormat.format(vote.occurredAt)}
            </p>
            <h2 id="featured-vote-title" className={styles.voteName}>
                {PROPOSITION_TYPE_NAMES[proposition.typeCode] ?? proposition.typeCode} ({proposition.typeCode}) {proposition.number}/{proposition.year}
            </h2>
            <p className={styles.ementa}>Texto oficial da Câmara: {proposition.summary}</p>
            <DataGate skeleton={<VoteHemicycleSkeleton />}>
                <ChamberVote seats={vote.seats} partyOrder={vote.partyOrder} voteId={vote.id} occurredAt={vote.occurredAt} />
                <p>
                    <strong>{vote.headline}.</strong>
                    {vote.roundNote && ` ${vote.roundNote}`}
                    {proposition.situation && <> Situação oficial na última coleta: {proposition.situation}.</>}
                </p>
                <Link className={styles.textLink} href={`/propostas/${proposition.id}`} prefetch={false} transitionTypes={NAV_FORWARD}>
                    Entender a proposta e ver cada voto
                </Link>
                <SourceNote sourceName="Câmara dos Deputados, votações nominais do plenário" sourceUrl={vote.sourceUrl} collectedAt={vote.collectedAt} />
            </DataGate>
        </article>
    );
}

// landing page: promise, one real vote, what the site shows and how to use it (DESIGN.md, "Home page"). The name search lives on
// /deputados, so the main button goes there
export default async function HomePage() {
    const { featuredVote, news, votesCollectedAt } = await loadHomeData();

    return (
        <PageTransition>
            <main id="conteudo" className={styles.page}>
                <section className={styles.hero} aria-labelledby="home-title">
                    <div className={styles.promise}>
                        <p className={styles.audience}>Dados oficiais da Câmara dos Deputados, de graça</p>
                        <h1 id="home-title" className={styles.title}>
                            {TITLE}
                        </h1>
                        <p className={styles.lead}>{LEAD}</p>
                        <FindDeputyButton />
                        <ListenButton text={`${TITLE}. ${LEAD} Toque em Encontrar meu deputado para começar.`} />
                    </div>
                    {featuredVote && <FeaturedVotePanel vote={featuredVote} />}
                </section>

                {featuredVote && (
                    <PageSection id="estado" icon="where" title="E os deputados do seu estado?" inMap={false}>
                        <DataGate skeleton={<SkeletonRows count={5} hasValue />}>
                            <StateExplorer
                                seats={featuredVote.seats}
                                partyOrder={featuredVote.partyOrder}
                                voteId={featuredVote.id}
                                occurredAt={featuredVote.occurredAt}
                                voteName={voteName(featuredVote)}
                            />
                            <SourceNote
                                sourceName="Câmara dos Deputados, votos individuais e situação dos deputados"
                                sourceUrl={DADOS_ABERTOS_URL}
                                collectedAt={featuredVote.collectedAt}
                            />
                        </DataGate>
                    </PageSection>
                )}

                <PageSection id="o-que-descobrir" icon="summary" title="O que você descobre sobre cada deputado" inMap={false}>
                    <p>Palavra difícil? Toque nas que estão em amarelo.</p>
                    <ul className={styles.cards}>
                        {DISCOVERIES.map(({ title, text }) => (
                            <li key={title} className={styles.card} data-reveal="rise">
                                <h3 className={styles.cardTitle}>{title}</h3>
                                <p>
                                    <GlossaryText text={text} />
                                </p>
                            </li>
                        ))}
                    </ul>
                </PageSection>

                <PageSection id="como-usar" icon="stages" title="Como usar" inMap={false}>
                    <ol className={styles.steps}>
                        {STEPS.map(({ title, text }, index) => (
                            <li key={title} data-reveal="rise">
                                <span className={styles.stepNumber} aria-hidden="true">
                                    {index + 1}
                                </span>
                                <div>
                                    <h3 className={styles.cardTitle}>{title}</h3>
                                    <p>{text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </PageSection>

                <PageSection id="novidades" icon="today" title="Novidades" inMap={false}>
                    <DataGate skeleton={<SkeletonRows count={3} hasMeta />}>
                        <NewsFeed items={news} visibleCount={VISIBLE_NEWS} />
                        <SourceNote sourceName="Votações: Câmara dos Deputados, votações nominais do plenário" sourceUrl={DADOS_ABERTOS_URL} collectedAt={votesCollectedAt} />
                    </DataGate>
                    <Link className={styles.textLink} href="/novidades" prefetch={false} transitionTypes={NAV_FORWARD}>
                        Ver todas as novidades
                    </Link>
                </PageSection>

                <PageSection id="trilha" icon="timeline" title="Percorra a história de quem governou o Brasil" inMap={false}>
                    <EraTrail eras={TRAIL_ERAS} />
                </PageSection>

                <PageSection id="palavra" icon="plain" title="Você conhece esta palavra?" inMap={false}>
                    <WordQuiz />
                </PageSection>

                <AppDownload />

                <PageSection id="conheca" icon="orientation" title="Conheça também" inMap={false}>
                    <ul className={styles.cards}>
                        {SHORTCUTS.map(({ href, title, text, icon: Icon }) => (
                            <li key={href} data-reveal="rise">
                                <Link href={href} prefetch={false} className={styles.shortcut} transitionTypes={NAV_FORWARD}>
                                    <Icon className={styles.icon} aria-hidden="true" />
                                    <span className={styles.body}>
                                        <span className={styles.cardTitle}>{title}</span>
                                        <span>{text}</span>
                                    </span>
                                    <ChevronRight className={styles.chevron} aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </PageSection>

                <PageSection id="perguntas" icon="facts" title="Perguntas comuns" inMap={false}>
                    <CommonQuestions />
                </PageSection>

                <section className={styles.closing} aria-labelledby="closing-title">
                    <h2 id="closing-title" className={styles.closingTitle}>
                        Como votou o deputado do seu estado?
                    </h2>
                    <FindDeputyButton />
                    <p className={styles.growing}>O polar ainda está crescendo: a agenda e a comparação entre deputados vêm depois.</p>
                </section>
            </main>
        </PageTransition>
    );
}