import Link from "next/link";
import styles from "./Logo.module.scss";

// the same drawing as brand/logo/polar-logo.svg: the reader (the solid circle) above the seats of the Câmara, which also draw the
// bowl of its building. The name is in outlines, so it does not wait for the font
const MARK_PATH =
    "M18 14a14 14 0 1 1 28 0a14 14 0 1 1 -28 0ZM55 14A23 23 0 0 1 45.25 32.8L42.11 27.67A17 17 0 0 0 49 14ZM42.69 34.37A23 23 0 0 1 21.31 34.37L24.45 29.23A17 17 0 0 0 39.55 29.23ZM18.75 32.8A23 23 0 0 1 9 14L15 14A17 17 0 0 0 21.89 27.67ZM64 14A32 32 0 0 1 59.27 30.74L54.31 27.36A26 26 0 0 0 58 14ZM57.59 33.22A32 32 0 0 1 43.61 43.82L41.7 38.12A26 26 0 0 0 52.62 29.84ZM40.77 44.77A32 32 0 0 1 23.23 44.77L25.15 39.08A26 26 0 0 0 38.85 39.08ZM20.39 43.82A32 32 0 0 1 6.41 33.22L11.38 29.84A26 26 0 0 0 22.3 38.12ZM4.73 30.74A32 32 0 0 1 0 14L6 14A26 26 0 0 0 9.69 27.36Z";
const NAME_PATH =
    "M75 46L75 14.67L81.95 14.67L82.86 17.81Q83.67 16.48 84.88 15.64Q86.1 14.81 87.45 14.38Q88.81 13.95 89.95 13.95Q93.1 13.95 95.45 15.48Q97.81 17 99.12 19.81Q100.43 22.62 100.43 26.48Q100.43 30.33 99.12 33.12Q97.81 35.9 95.45 37.38Q93.1 38.86 89.95 38.86Q88.81 38.86 87.45 38.43Q86.1 38 84.88 37.12Q83.67 36.24 82.86 34.95L82.86 46ZM87.43 32.81Q89.38 32.81 90.86 31.21Q92.33 29.62 92.33 26.48Q92.33 23.38 90.86 21.67Q89.38 19.95 87.43 19.95Q85.48 19.95 83.98 21.36Q82.48 22.76 82.48 26.29Q82.48 29.81 83.98 31.31Q85.48 32.81 87.43 32.81ZM114.67 38.86Q112.19 38.86 109.9 38.1Q107.62 37.33 105.81 35.79Q104 34.24 102.98 31.88Q101.95 29.52 101.95 26.33Q101.95 23.14 102.98 20.81Q104 18.48 105.81 16.95Q107.62 15.43 109.9 14.69Q112.19 13.95 114.67 13.95Q117.19 13.95 119.45 14.69Q121.71 15.43 123.52 16.95Q125.33 18.48 126.36 20.81Q127.38 23.14 127.38 26.33Q127.38 29.52 126.36 31.88Q125.33 34.24 123.52 35.79Q121.71 37.33 119.45 38.1Q117.19 38.86 114.67 38.86ZM114.67 32.86Q116.1 32.86 117.14 32.12Q118.19 31.38 118.79 29.93Q119.38 28.48 119.38 26.33Q119.38 24.14 118.76 22.74Q118.14 21.33 117.1 20.64Q116.05 19.95 114.67 19.95Q113.33 19.95 112.26 20.64Q111.19 21.33 110.57 22.74Q109.95 24.14 109.95 26.33Q109.95 28.48 110.55 29.93Q111.14 31.38 112.21 32.12Q113.29 32.86 114.67 32.86ZM137.95 38.29Q134.95 38.29 133.14 37.76Q131.33 37.24 130.55 35.76Q129.76 34.29 129.76 31.38L129.76 4.57L137.67 4.57L137.67 28.9Q137.67 30.86 138.24 31.43Q138.81 32 140.81 32L143.05 32L143.05 38.29ZM153.14 38.86Q150.71 38.86 148.81 38Q146.9 37.14 145.83 35.57Q144.76 34 144.76 31.9Q144.76 29.05 146.69 27.26Q148.62 25.48 152.17 24.52Q155.71 23.57 160.57 23.33L160.57 22.67Q160.57 20.76 159.52 20Q158.48 19.24 156.67 19.24Q155.33 19.24 154.24 19.93Q153.14 20.62 152.76 21.81L146.1 19.52Q147.29 17.19 150.1 15.57Q152.9 13.95 157.1 13.95Q162.33 13.95 165.24 16.21Q168.14 18.48 168.14 23.43L168.14 29.48Q168.14 31.14 168.24 32.83Q168.33 34.52 168.52 35.95Q168.71 37.38 168.95 38.29L161.57 38.29L160.76 35.48Q159.48 37.43 157.5 38.14Q155.52 38.86 153.14 38.86ZM155.9 33.57Q157.33 33.57 158.38 33.14Q159.43 32.71 160 31.62Q160.57 30.52 160.57 28.57L160.57 27.95Q156.29 28.19 154.64 29.07Q153 29.95 153 31.24Q153 32.29 153.83 32.93Q154.67 33.57 155.9 33.57ZM171.62 38.29L171.62 14.67L177.86 14.67L179.14 19Q179.81 17 181.1 15.86Q182.38 14.71 184.05 14.26Q185.71 13.81 187.48 13.95L187.48 21.76Q185.19 21.38 183.38 21.79Q181.57 22.19 180.52 23.5Q179.48 24.81 179.48 27.19L179.48 38.29Z";

const DRAWING_WIDTH = 187.48;
const DRAWING_HEIGHT = 46;
const MARK_WIDTH = 64;

interface LogoDrawingProps {
    className?: string;
    // in pixels, for a share image: next/og reads the size and the color from the drawing. On the site they come from the style sheet
    height?: number;
    color?: string;
}

export function LogoDrawing({ className, height, color = "currentColor" }: Readonly<LogoDrawingProps>) {
    return (
        <svg
            className={className}
            width={height && (height * DRAWING_WIDTH) / DRAWING_HEIGHT}
            height={height}
            viewBox={`0 0 ${DRAWING_WIDTH} ${DRAWING_HEIGHT}`}
            fill={color}
            aria-hidden="true"
        >
            <path d={MARK_PATH} />
            <path d={NAME_PATH} />
        </svg>
    );
}

interface LogoProps {
    // phones show only the mark, to leave room for the name of the section being read
    isMarkOnPhones?: boolean;
}

export function Logo({ isMarkOnPhones = false }: Readonly<LogoProps>) {
    return (
        <Link href="/" className={styles.logo} data-mark-on-phones={isMarkOnPhones || undefined} aria-label="polar, página inicial">
            <LogoDrawing className={styles.drawing} />
            {isMarkOnPhones && (
                <svg className={styles.mark} viewBox={`0 0 ${MARK_WIDTH} ${DRAWING_HEIGHT}`} fill="currentColor" aria-hidden="true">
                    <path d={MARK_PATH} />
                </svg>
            )}
        </Link>
    );
}