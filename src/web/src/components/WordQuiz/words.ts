export interface QuizWord {
    // id of the entry in the dictionary (src/db/src/glossary.ts)
    termId: string;
    word: string;
    options: readonly string[];
    rightIndex: number;
    // shown after the answer
    more: string;
}

// the right answers are shortened from the definitions of the dictionary: a change there has to be repeated here
export const QUIZ_WORDS: readonly QuizWord[] = [
    {
        termId: "plenario",
        word: "Plenário",
        options: ["Reunião de todos os deputados para votar", "Grupo pequeno que estuda um só tema", "Documento com os gastos do deputado"],
        rightIndex: 0,
        more: "É no Plenário que a Câmara toma as suas decisões.",
    },
    {
        termId: "urgencia",
        word: "Urgência",
        options: ["Sessão feita de madrugada", "Pedido para votar um projeto logo", "Lei que já vale em todo o país"],
        rightIndex: 1,
        more: "O projeto deixa de esperar a sua vez na fila. Para valer, o pedido precisa do voto da maioria absoluta (a metade mais um de todos os deputados).",
    },
    {
        termId: "destaque",
        word: "Destaque",
        options: ["Prêmio para o deputado mais presente", "Notícia principal do dia na Câmara", "Pedido para votar à parte um pedaço do projeto"],
        rightIndex: 2,
        more: "Os deputados podem aprovar o projeto e depois decidir só sobre aquele pedaço.",
    },
];