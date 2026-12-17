import type { Metadata } from "next";
import { parseInitialStep, RegisterFlow } from "@/features/auth";

export const metadata: Metadata = {
    title: "Buat Akun — Ingatin.ai",
    description: "Buat akun dan hubungkan WhatsApp-mu dengan Ingatin.ai.",
};

interface RegisterPageProps {
    searchParams: Promise<{ step?: string | string[] }>;
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
    const resolved = await searchParams;
    const initialStep = parseInitialStep(resolved.step);

    return <RegisterFlow initialStep={initialStep} />;
}
