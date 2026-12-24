"use client";

import Link from "next/link";
import { House, RotateCw } from "lucide-react";
import { MessagePage } from "@/components/MessagePage/MessagePage";

interface ErrorPageProps {
    retry: () => void;
}

// a page that failed while it was rendered, almost always because the database did not answer in time
export default function ErrorPage({ retry }: Readonly<ErrorPageProps>) {
    return (
        <MessagePage label="Algo falhou" title="Não deu para abrir esta página" text="O problema é do polar, não do seu aparelho. Tente de novo em alguns instantes.">
            <button type="button" onClick={() => retry()}>
                <RotateCw aria-hidden="true" />
                Tentar de novo
            </button>
            <Link href="/" prefetch={false}>
                <House aria-hidden="true" />
                Início
            </Link>
        </MessagePage>
    );
}