import { LogoDrawing } from "@/components/Logo/Logo";

const INK = "#121110";
const LOGO_HEIGHT = 40;

interface ShareImageFooterProps {
    // what the image shows and where it comes from, one line each
    subject: string | null;
    source: string;
}

// foot of the share images: the logo on the left, the subject and the source on the right. The styles are inline because next/og
// draws the image without style sheets
export function ShareImageFooter({ subject, source }: Readonly<ShareImageFooterProps>) {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 20,
                borderTop: "2px solid rgba(18, 17, 16, 0.2)",
                color: INK,
                fontSize: 20,
                lineHeight: 1.3,
            }}
        >
            <LogoDrawing height={LOGO_HEIGHT} color={INK} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                {subject && <div style={{ display: "flex" }}>{subject}</div>}
                <div style={{ display: "flex" }}>{source}</div>
            </div>
        </div>
    );
}