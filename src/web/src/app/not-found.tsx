import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, House, Landmark, MapPin, Users, type LucideIcon } from "lucide-react";
import { MessagePage } from "@/components/MessagePage/MessagePage";

export const metadata: Metadata = { title: "Página não encontrada" };

const LINKS: readonly { href: string; label: string; icon: LucideIcon }[] = [
    { href: "/", label: "Início", icon: House },
    { href: "/deputados", label: "Deputados", icon: Users },
    { href: "/governantes", label: "Governantes", icon: Landmark },
    { href: "/marcos", label: "Marcos", icon: MapPin },
    { href: "/glossario", label: "Dicionário", icon: BookOpen },
];

// an address that does not exist, a record the database does not have and an area that is not ready all end here
export default function NotFound() {
    return (
        <MessagePage label="Erro 404" title="Página não encontrada" text="O endereço pode ter mudado ou esta parte do polar ainda não está pronta. Siga por um destes caminhos:">
            {LINKS.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} prefetch={false}>
                    <Icon aria-hidden="true" />
                    {label}
                </Link>
            ))}
        </MessagePage>
    );
}