import type { Metadata } from "next";
import { listPlenaryVoteGroups } from "@polar/db";
import { DataGate } from "@/components/DebugDataToggle/DataGate";
import { GlossaryText } from "@/components/GlossaryText/GlossaryText";
import { ListenButton } from "@/components/ListenButton/ListenButton";
import { NewsFeed } from "@/components/NewsFeed/NewsFeed";
import { buildNewsItems } from "@/components/NewsFeed/newsItems";
import { PageTransition } from "@/components/PageTransition/PageTransition";
import { SkeletonRows } from "@/components/Skeleton/Skeleton";
import { SourceNote } from "@/components/SourceNote/SourceNote";
import styles from "./page.module.scss";

// every ingestion runs at most once a day, and runs mark the pages stale through /api/revalidate
export const revalidate = 86400;

const DADOS_ABERTOS_URL = "https://dadosabertos.camara.leg.br/";
const NEWS_PER_KIND = 30;

export const metadata: Metadata = {
    title: "Novidades",
    description: "As votações mais recentes da Câmara dos Deputados e o que há de novo no polar, com a data, a fonte e o link para saber mais.",
    alternates: { canonical: "/novidades" },
};

const LISTEN_TEXT =
    "Novidades. Aqui estão as votações mais recentes da Câmara e o que há de novo no polar. Toque em uma novidade para saber mais. Você também pode ver só as da Câmara ou só as do polar.";

export default async function NewsPage() {
    const data = await listPlenaryVoteGroups();

    return (
        <PageTransition>
            <main id="conteudo" className={styles.page}>
                <section className={styles.intro} aria-labelledby="news-title">
                    <p className={styles.kicker}>Na Câmara e no polar</p>
                    <h1 id="news-title" className={styles.name}>
                        Novidades
                    </h1>
                    <p className={styles.lead}>Aqui estão as votações mais recentes da Câmara e o que há de novo no polar.</p>
                    <div className={styles.actions}>
                        <ListenButton text={LISTEN_TEXT} />
                    </div>
                </section>

                <section className={styles.block} aria-labelledby="list-title">
                    <p className={styles.sectionKicker}>Da mais nova para a mais antiga</p>
                    <h2 id="list-title" className={styles.title}>
                        Últimas novidades
                    </h2>
                    <p className={styles.text}>Toque em uma novidade para saber mais.</p>
                    <DataGate skeleton={<SkeletonRows count={5} hasMeta hasValue />}>
                        <NewsFeed items={buildNewsItems(data.groups, NEWS_PER_KIND)} />
                        <SourceNote sourceName="Câmara dos Deputados, votações nominais do plenário" sourceUrl={DADOS_ABERTOS_URL} collectedAt={data.collectedAt} />
                    </DataGate>
                </section>

                <section className={styles.block} aria-labelledby="rule-title">
                    <p className={styles.sectionKicker}>A mesma regra para todas</p>
                    <h2 id="rule-title" className={styles.title}>
                        Como escolhemos
                    </h2>
                    <div className={styles.rule}>
                        <p>
                            <GlossaryText text="As novidades da Câmara seguem uma regra fixa. De cada proposta, mostramos a [[votacao-nominal|votação nominal]] mais recente do texto principal. Na votação nominal, o voto de cada deputado fica registrado." />
                        </p>
                        <p>O texto principal é a proposta em si. Pedidos e trechos votados à parte não entram na lista.</p>
                        <p>
                            Mostramos as {NEWS_PER_KIND} propostas com votação mais recente. Ninguém escolhe por partido, por tema ou por resultado.
                        </p>
                        <p>O resumo de cada proposta é o texto oficial da Câmara. Quando ele é longo, mostramos só o começo.</p>
                        <p>As novidades do polar são escritas por quem faz o site.</p>
                    </div>
                </section>
            </main>
        </PageTransition>
    );
}