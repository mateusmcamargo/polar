import { PARTY_COLORS } from "@polar/db/party-colors";
import styles from "./PartyBadge.module.scss";

const NO_PARTY_ACRONYM = "S.PART.";
const WHITE = "#FFFFFF";
const INK = "#121110";
const MINIMUM_TEXT_CONTRAST = 4.5;

function relativeLuminance(hexColor: string): number {
    const channels = [1, 3, 5].map((start) => {
        const value = Number.parseInt(hexColor.slice(start, start + 2), 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    const [red = 0, green = 0, blue = 0] = channels;
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastBetween(firstHex: string, secondHex: string): number {
    const luminances = [relativeLuminance(firstHex), relativeLuminance(secondHex)];
    return (Math.max(...luminances) + 0.05) / (Math.min(...luminances) + 0.05);
}

// one percent steps of the way from a color to black or to white
function mixHex(hexColor: string, target: 0 | 255, percent: number): string {
    const channels = [1, 3, 5].map((start) => {
        const value = Number.parseInt(hexColor.slice(start, start + 2), 16);
        return Math.round(value + ((target - value) * percent) / 100)
            .toString(16)
            .padStart(2, "0");
    });
    return `#${channels.join("")}`;
}

export interface PartyNameColors {
    fill: string;
    hasWhiteText: boolean;
}

// colors of a party name written on the party color: white or ink text, whichever has the higher contrast. The official color of
// some parties reaches 4.5:1 with neither, so the fill behind the name moves away from the text just until it does (2% for PCdoB,
// 3% for CIDADANIA). Seats, maps and charts, with no text on top, keep the official color
export function partyNameColors(partyColor: string): PartyNameColors {
    const hasWhiteText = contrastBetween(partyColor, WHITE) >= contrastBetween(partyColor, INK);
    let fill = partyColor;
    for (let percent = 1; contrastBetween(fill, hasWhiteText ? WHITE : INK) < MINIMUM_TEXT_CONTRAST; percent++) {
        fill = mixHex(partyColor, hasWhiteText ? 0 : 255, percent);
    }
    return { fill, hasWhiteText };
}

export function partyTextToken({ hasWhiteText }: PartyNameColors): string {
    return hasWhiteText ? "var(--color-on-data-dark)" : "var(--color-on-data-light)";
}

interface PartyBadgeProps {
    acronym: string | null;
}

export function PartyBadge({ acronym }: Readonly<PartyBadgeProps>) {
    if (!acronym || acronym === NO_PARTY_ACRONYM) {
        return <span className={styles.neutral}>Sem partido</span>;
    }

    const partyColor = PARTY_COLORS[acronym];
    if (!partyColor) {
        return <span className={styles.neutral}>{acronym}</span>;
    }

    const nameColors = partyNameColors(partyColor.color);
    return (
        <span className={styles.badge} style={{ backgroundColor: nameColors.fill, color: partyTextToken(nameColors) }}>
            {acronym}
        </span>
    );
}