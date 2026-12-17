import Link from "next/link";
import type { ReactNode } from "react";
import { AuthShowcasePanel } from "./AuthShowcasePanel";

interface AuthShellProps {
    children: ReactNode;
}

/** Responsive auth shell: centered card on mobile/tablet, 45/55 split screen on desktop. */
export function AuthShell({ children }: AuthShellProps) {
    return (
        <div className="min-h-screen w-full bg-[#F6F1E7] lg:grid lg:grid-cols-[45%_55%]">
            <AuthShowcasePanel />

            <div className="flex min-h-screen w-full flex-col items-center bg-[#F6F1E7] px-5 py-9 sm:px-6 lg:justify-center lg:px-10 lg:py-12">
                <Link
                    href="/"
                    className="font-serif text-[32px] font-normal leading-none tracking-[-0.02em] text-[#1B2A22] lg:hidden"
                >
                    Ingatin.ai
                </Link>

                <main className="mt-7 w-full max-w-[420px] rounded-[20px] border border-[#E3DCCB] bg-[#FFFDF8] px-6 py-7 shadow-[0_2px_8px_rgba(27,42,34,0.03)] sm:px-7 sm:py-8 lg:mt-0 lg:max-w-[440px] lg:px-8 lg:py-9 lg:shadow-[0_10px_32px_rgba(27,42,34,0.06)]">
                    {children}
                </main>
            </div>
        </div>
    );
}
