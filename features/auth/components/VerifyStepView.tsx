"use client";

import { AuthButton, AuthStepper, WhatsAppQrCard } from "../ui";
import { formatCountdown } from "../utils/auth-helpers";

interface VerifyStepViewProps {
    code: string;
    secondsLeft: number;
    onOpenWhatsApp: () => void;
    onResend: () => void;
    onEditPhone: () => void;
}

/** Step 2 (Active): WhatsApp verification screen with prefilled message & live countdown. */
export function VerifyStepView({
    code,
    secondsLeft,
    onOpenWhatsApp,
    onResend,
    onEditPhone,
}: VerifyStepViewProps) {
    return (
        <div>
            <AuthStepper currentStep={2} />

            <h1 className="mt-7 font-serif text-[34px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1B2A22]">
                Verifikasi lewat
                <br />
                WhatsApp
            </h1>

            <p className="mt-3 text-[15px] leading-[1.55] text-[#536057]">
                Ketuk tombolnya. WhatsApp akan terbuka dengan pesan siap kirim. Tinggal tekan kirim.
            </p>

            <div className="mt-5 rounded-[14px] bg-[#E8EDE2] px-5 py-4 text-[14px] leading-[1.6] text-[#1B2A22]">
                <p>Halo Ingatin.ai, saya mau verifikasi akun.</p>
                <p className="mt-1">
                    Kode:{" "}
                    <span className="font-mono font-semibold text-[#1F6F4A]">
                        {code}
                    </span>
                </p>
            </div>

            <div className="mt-5">
                <AuthButton variant="forest" onClick={onOpenWhatsApp}>
                    Buka WhatsApp &amp; kirim kode
                </AuthButton>
            </div>

            <WhatsAppQrCard code={code} />

            <hr className="my-5 border-0 border-t border-[#E3DCCB] lg:hidden" />

            <div className="flex items-center gap-2.5 lg:mt-5">
                <span className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8EDE2]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#1F6F4A]" />
                </span>
                <p className="text-[13px] font-semibold text-[#1F6F4A]">
                    Menunggu pesan dari WhatsApp kamu...
                </p>
            </div>

            <p className="mt-3 font-mono text-sm text-[#536057]">
                Kode berlaku {formatCountdown(secondsLeft)}
            </p>

            <div className="mt-5 flex items-center justify-between gap-4 text-[13px]">
                <button
                    type="button"
                    onClick={onResend}
                    className="cursor-pointer font-semibold text-[#1B2A22] transition-colors hover:text-[#1F6F4A]"
                >
                    Kirim ulang kode
                </button>

                <p className="text-[#536057]">
                    Salah nomor?{" "}
                    <button
                        type="button"
                        onClick={onEditPhone}
                        className="cursor-pointer font-semibold text-[#1F6F4A] underline underline-offset-4 transition-opacity hover:opacity-80"
                    >
                        Ubah
                    </button>
                </p>
            </div>
        </div>
    );
}
