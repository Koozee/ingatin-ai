import type { Metadata } from "next";
import { LoginForm } from "@/features/auth";

export const metadata: Metadata = {
    title: "Masuk — Ingatin.ai",
    description:
        "Masuk ke akun Ingatin.ai untuk melihat catatan dan pengingatmu.",
};

export default function LoginPage() {
    return <LoginForm />;
}
