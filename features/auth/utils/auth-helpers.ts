import type { AuthRegisterStep, IPasswordStrength } from "../types";

export const VERIFICATION_TTL_SECONDS = 600;
export const DEFAULT_VERIFICATION_CODE = "ING-4821";

const VALID_STEPS: AuthRegisterStep[] = [
    "register",
    "verify",
    "expired",
    "verified",
];

/** Evaluates password strength across 4 levels with Indonesian labels and color tokens. */
export function evaluatePasswordStrength(password: string): IPasswordStrength {
    if (!password) {
        return {
            score: 0,
            label: "Belum diisi",
            barColorClass: "bg-[#E3DCCB]",
            labelColorClass: "text-[#536057]",
        };
    }

    if (password.length < 8) {
        return {
            score: 1,
            label: "Lemah",
            barColorClass: "bg-[#8A2E26]",
            labelColorClass: "text-[#8A2E26]",
        };
    }

    let varietyCount = 0;
    if (/[a-z]/.test(password)) varietyCount += 1;
    if (/[A-Z]/.test(password)) varietyCount += 1;
    if (/\d/.test(password)) varietyCount += 1;
    if (/[^a-zA-Z\d]/.test(password)) varietyCount += 1;

    if (password.length >= 10 && varietyCount >= 3) {
        return {
            score: 4,
            label: "Kuat",
            barColorClass: "bg-[#1F6F4A]",
            labelColorClass: "text-[#1F6F4A]",
        };
    }

    if (varietyCount >= 2) {
        return {
            score: 3,
            label: "Bagus",
            barColorClass: "bg-[#1F6F4A]/70",
            labelColorClass: "text-[#1F6F4A]",
        };
    }

    return {
        score: 2,
        label: "Cukup",
        barColorClass: "bg-[#D9622B]",
        labelColorClass: "text-[#D9622B]",
    };
}

/** Formats remaining seconds as MM:SS. */
export function formatCountdown(totalSeconds: number): string {
    const safeSeconds = Math.max(0, Math.floor(totalSeconds));
    const minutes = Math.floor(safeSeconds / 60);
    const seconds = safeSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/** Generates a 4-digit verification code (call only inside event handlers). */
export function generateVerificationCode(): string {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `ING-${num}`;
}

/** Normalizes raw phone input into digits without leading 0 or country code 62. */
export function sanitizeIndonesianPhone(raw: string): string {
    let digits = raw.replace(/\D/g, "");
    if (digits.startsWith("62")) {
        digits = digits.slice(2);
    }
    while (digits.startsWith("0")) {
        digits = digits.slice(1);
    }
    return digits.slice(0, 13);
}

/** Builds a WhatsApp deep link prefilled with the verification message and code. */
export function buildWhatsAppVerificationUrl(code: string): string {
    const text = `Halo Ingatin.ai, saya mau verifikasi akun.\nKode: ${code}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/** Safely maps optional query param into a valid registration step. */
export function parseInitialStep(stepParam?: string | string[]): AuthRegisterStep {
    const raw = Array.isArray(stepParam) ? stepParam[0] : stepParam;
    if (raw && VALID_STEPS.includes(raw as AuthRegisterStep)) {
        return raw as AuthRegisterStep;
    }
    return "register";
}
