import { ChevronDown } from "lucide-react";
import styles from "./CommonQuestions.module.scss";

const QUESTIONS: readonly { question: string; answer: string }[] = [
    {
        question: "O polar é do governo?",
        answer: "Não. É um projeto independente que organiza dados públicos da Câmara e de outros órgãos oficiais.",
    },
    {
        question: "O polar apoia algum partido?",
        answer: "Não. Todos os deputados aparecem com os mesmos dados e as mesmas regras de cálculo.",
    },
    {
        question: "Preciso pagar ou fazer cadastro?",
        answer: "Não. Todas as páginas são abertas e gratuitas.",
    },
    {
        question: "De onde vêm os dados?",
        answer: "Os dados dos deputados vêm de fontes oficiais, como os Dados Abertos da Câmara dos Deputados. O link da fonte e a data da coleta ficam junto dos dados.",
    },
];

// native details, so it works without JavaScript; the first one starts open to show that the others open too
export function CommonQuestions() {
    return (
        <div className={styles.questions}>
            {QUESTIONS.map(({ question, answer }, index) => (
                <details key={question} className={styles.item} open={index === 0}>
                    <summary>
                        {question}
                        <ChevronDown aria-hidden="true" />
                    </summary>
                    <p className={styles.answer}>{answer}</p>
                </details>
            ))}
        </div>
    );
}