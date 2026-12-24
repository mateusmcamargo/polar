import type { ReactNode } from "react";
import styles from "./MessagePage.module.scss";

interface MessagePageProps {
    label: string;
    title: string;
    text: string;
    // what the person can do next: links or a button
    children: ReactNode;
}

// a page with only a message, for an address that does not exist or a page that failed: one comic panel says what happened and
// the ways out come right below it
export function MessagePage({ label, title, text, children }: Readonly<MessagePageProps>) {
    return (
        <main id="conteudo" className={styles.page}>
            <div className={styles.field}>
                <section className={styles.panel} aria-labelledby="message-title">
                    <p className={styles.label}>{label}</p>
                    <h1 id="message-title" className={styles.title}>
                        {title}
                    </h1>
                    <p>{text}</p>
                </section>
            </div>
            <div className={styles.actions}>{children}</div>
        </main>
    );
}