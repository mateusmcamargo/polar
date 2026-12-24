"use client";

import { useState } from "react";
import styles from "./AppDownload.module.scss";

type Phone = "android" | "iphone";

// steps from the official help in Portuguese, read on 2026-12-24:
// https://support.google.com/chrome/answer/15085120?hl=pt-BR&co=GENIE.Platform%3DAndroid
// https://support.apple.com/pt-br/guide/iphone/iphea86e5236/ios (iOS 27; in iOS 26 the menu of the page is the "Mais" button)
const PHONES: readonly { id: Phone; label: string; steps: readonly string[] }[] = [
    {
        id: "android",
        label: "Android",
        steps: [
            "Abra o polar no Chrome.",
            "Toque nos três pontos, à direita do endereço do site.",
            "Toque em “Instalar e criar atalho” e depois em “Criar atalho”.",
            "Toque em “Adicionar”.",
        ],
    },
    {
        id: "iphone",
        label: "iPhone",
        steps: [
            "Abra o polar no Safari.",
            "Abra o menu da página, ao lado do endereço do site, e toque em “Compartilhar”. Se o botão de compartilhar (um quadrado com uma seta) já aparecer na tela, toque direto nele.",
            "Desça a lista e toque em “Adicionar à Tela de Início”.",
            "Toque em “Adicionar”.",
        ],
    },
];

// how to put the site on the home screen, for the kind of phone the reader chooses
export function PhoneSteps() {
    const [phone, setPhone] = useState<Phone>("android");
    const [hasChosen, setHasChosen] = useState(false);
    const current = PHONES.find((option) => option.id === phone);

    return (
        <>
            <div className={styles.phones} role="group" aria-label="Tipo de celular">
                {PHONES.map((option) => (
                    <button
                        key={option.id}
                        type="button"
                        className={styles.phone}
                        aria-pressed={option.id === phone}
                        onClick={() => {
                            setPhone(option.id);
                            setHasChosen(true);
                        }}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
            <div aria-live="polite">
                <ol key={phone} className={hasChosen ? `${styles.steps} ${styles.changed}` : styles.steps}>
                    {current?.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
            </div>
        </>
    );
}