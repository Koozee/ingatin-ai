"use client";

import { AuthButton, AuthStepper } from "../ui";

interface VerifyExpiredViewProps {
    code: string;
    onResend: () => void;
    onEditPhone: () => void;
}

/** Step 2 (Expired): Verification timeout screen matching Screen 3 design. */
export function VerifyExpiredView({
    code,
    onResend,
    onEditPhone,
}: VerifyExpiredViewProps) {
    return (
        <div>
            <AuthStepper currentStep={2} />

            <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1F6F4A]">
                WAKTU VERIFIKASI HABIS
            </p>

            <h1 className="mt-2 font-serif text-[34px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1B2A22]">
                Kode kedaluwarsa
            </h1>

            <p className="mt-3 text-[15px] leading-[1.55] text-[#536057]">
                Kode tadi sudah nggak bisa dipakai. Minta kode baru, lalu kirim lewat WhatsApp.
            </p>

            <div className="mt-5 rounded-[12px] bg-[#FAEDE5] px-4 py-3.5">
                <p className="text-[13px] font-semibold text-[#8A2E26]">
                    Kode {code} sudah kedaluwarsa.
                </p>
            </div>

            <hr className="my-5 border-0 border-t border-[#E3DCCB]" />

            <p className="font-mono text-sm text-[#8A2E26]">
                Kode berlaku 00:00
            </p>

            <div className="mt-5">
                <AuthButton variant="terracotta" onClick={onResend}>
                    Kirim ulang kode
                </AuthButton>
            </div>

            <p className="mt-5 text-center text-[13px] text-[#536057]">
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
    );
}
