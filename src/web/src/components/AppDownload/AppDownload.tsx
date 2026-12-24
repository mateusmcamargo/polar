import { PhoneSteps } from "./PhoneSteps";
import { STORE_LINKS } from "./storeLinks";
import styles from "./AppDownload.module.scss";

function availablePhones(hasAppStore: boolean, hasGooglePlay: boolean): string {
    if (hasAppStore && hasGooglePlay) {
        return "Android e iPhone";
    }
    return hasAppStore ? "iPhone" : "Android";
}

// a whole section with its own title, because the title depends on the stores: do not wrap it with PageSection
export function AppDownload() {
    const { appStore, googlePlay } = STORE_LINKS;
    const isLaunched = appStore !== null || googlePlay !== null;

    return (
        <section id="aplicativo" className={styles.field} aria-labelledby="aplicativo-title">
            <div className={styles.panel} data-reveal="rise">
                <h2 id="aplicativo-title" className={styles.title}>
                    {isLaunched ? "Baixe o aplicativo" : "Aplicativo em breve"}
                </h2>
                {isLaunched ? (
                    <>
                        <p>De graça, para {availablePhones(appStore !== null, googlePlay !== null)}.</p>
                        <ul className={styles.stores}>
                            {appStore !== null && (
                                <li>
                                    <a href={appStore}>Baixar na App Store</a>
                                </li>
                            )}
                            {googlePlay !== null && (
                                <li>
                                    <a href={googlePlay}>Baixar no Google Play</a>
                                </li>
                            )}
                        </ul>
                    </>
                ) : (
                    <>
                        <p>Enquanto isso, coloque o polar na tela do seu celular. Qual é o seu?</p>
                        <PhoneSteps />
                    </>
                )}
            </div>
        </section>
    );
}