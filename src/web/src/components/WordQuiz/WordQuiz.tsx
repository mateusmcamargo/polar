"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { GlossaryText } from "@/components/GlossaryText/GlossaryText";
import { QUIZ_WORDS } from "./words";
import styles from "./WordQuiz.module.scss";

// guess the meaning of a word of politics; the answer links to the dictionary. The glossary is already in the bundle of every page
// (GlossaryDialog, in the root layout), so GlossaryText adds nothing to it
export function WordQuiz() {
    const headingId = useId();
    const headingRef = useRef<HTMLHeadingElement>(null);
    const [wordIndex, setWordIndex] = useState(0);
    const [chosenIndex, setChosenIndex] = useState<number | null>(null);
    // stays false until the first change of word, so the page does not move the focus or animate when it loads
    const [hasChangedWord, setHasChangedWord] = useState(false);
    const current = QUIZ_WORDS[wordIndex];

    // the button that changes the word is replaced with it, so the focus goes to the new question
    useEffect(() => {
        if (hasChangedWord) {
            headingRef.current?.focus({ preventScroll: true });
        }
    }, [hasChangedWord, wordIndex]);

    if (!current) {
        return null;
    }

    const isAnswered = chosenIndex !== null;
    const isRight = chosenIndex === current.rightIndex;

    function showNextWord() {
        setWordIndex((index) => (index + 1) % QUIZ_WORDS.length);
        setChosenIndex(null);
        setHasChangedWord(true);
    }

    function optionClass(index: number): string {
        if (isAnswered && index === current?.rightIndex) {
            return `${styles.option} ${styles.right}`;
        }
        return index === chosenIndex ? `${styles.option} ${styles.wrong}` : `${styles.option}`;
    }

    return (
        <div key={current.termId} className={hasChangedWord ? `${styles.quiz} ${styles.changed}` : styles.quiz}>
            <h3 ref={headingRef} id={headingId} className={styles.question} tabIndex={-1}>
                O que é “{current.word}”?
            </h3>
            <div className={styles.options} role="group" aria-labelledby={headingId}>
                {current.options.map((option, index) => (
                    <button
                        key={option}
                        type="button"
                        className={optionClass(index)}
                        aria-disabled={isAnswered}
                        onClick={() => {
                            if (!isAnswered) {
                                setChosenIndex(index);
                            }
                        }}
                    >
                        {isAnswered && index === current.rightIndex && (
                            <>
                                <Check aria-hidden="true" />
                                <span className="visually-hidden">Resposta certa: </span>
                            </>
                        )}
                        {isAnswered && index === chosenIndex && !isRight && (
                            <>
                                <X aria-hidden="true" />
                                <span className="visually-hidden">Resposta errada: </span>
                            </>
                        )}
                        <span>{option}</span>
                    </button>
                ))}
            </div>
            <div className={styles.answer} aria-live="polite">
                {isAnswered ? (
                    <div className={styles.result}>
                        <p>
                            <strong>{isRight ? "Isso mesmo." : `A resposta é: ${current.options[current.rightIndex]}.`}</strong> {current.more}
                        </p>
                        <p>
                            Veja no dicionário: <GlossaryText text={`[[${current.termId}|${current.word}]]`} />
                        </p>
                    </div>
                ) : (
                    <p>Toque na resposta que você acha certa.</p>
                )}
            </div>
            <button type="button" className={styles.next} onClick={showNextWord}>
                Outra palavra
            </button>
        </div>
    );
}