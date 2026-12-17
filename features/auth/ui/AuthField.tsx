"use client";

import { useState } from "react";

interface BaseFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
    helperText?: string;
    autoComplete?: string;
}

function FieldMessage({
    error,
    helperText,
}: {
    error?: string;
    helperText?: string;
}) {
    if (error) {
        return <p className="mt-1.5 text-xs text-[#8A2E26]">{error}</p>;
    }
    if (helperText) {
        return <p className="mt-1.5 text-xs text-[#536057]">{helperText}</p>;
    }
    return null;
}

const getWrapperBorderClass = (hasError: boolean) =>
    hasError
        ? "border-[#8A2E26] focus-within:border-[#8A2E26] focus-within:ring-1 focus-within:ring-[#8A2E26]"
        : "border-[#536057] focus-within:border-[#1F6F4A] focus-within:ring-1 focus-within:ring-[#1F6F4A]";

/** Standard labeled text input matching the warm editorial form styling. */
export function AuthTextField({
    id,
    label,
    value,
    onChange,
    placeholder,
    error,
    helperText,
    autoComplete,
}: BaseFieldProps) {
    return (
        <div className="flex flex-col">
            <label htmlFor={id} className="text-sm font-semibold text-[#1B2A22]">
                {label}
            </label>
            <input
                id={id}
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                autoComplete={autoComplete}
                aria-invalid={Boolean(error)}
                className={`mt-2 h-[50px] w-full rounded-[12px] border bg-[#FFFDF8] px-4 text-[15px] text-[#1B2A22] placeholder:text-[#536057]/60 focus:outline-none transition-colors ${getWrapperBorderClass(Boolean(error))}`}
            />
            <FieldMessage error={error} helperText={helperText} />
        </div>
    );
}

/** Indonesian WhatsApp phone input with fixed +62 prefix and divider. */
export function AuthPhoneField({
    id,
    label,
    value,
    onChange,
    placeholder = "812 3456 7890",
    error,
    helperText,
}: BaseFieldProps) {
    return (
        <div className="flex flex-col">
            <label htmlFor={id} className="text-sm font-semibold text-[#1B2A22]">
                {label}
            </label>
            <div
                className={`mt-2 flex h-[50px] w-full items-center rounded-[12px] border bg-[#FFFDF8] px-4 transition-colors ${getWrapperBorderClass(Boolean(error))}`}
            >
                <span className="shrink-0 pr-3 text-[15px] font-medium text-[#1B2A22]">
                    +62
                </span>
                <span aria-hidden="true" className="h-5 w-px shrink-0 bg-[#E3DCCB]" />
                <input
                    id={id}
                    type="tel"
                    inputMode="numeric"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    autoComplete="tel-national"
                    aria-invalid={Boolean(error)}
                    className="h-full w-full bg-transparent pl-3 text-[15px] text-[#1B2A22] placeholder:text-[#536057]/60 focus:outline-none"
                />
            </div>
            <FieldMessage error={error} helperText={helperText} />
        </div>
    );
}

/** Password input with inline Lihat / Tutup visibility toggle. */
export function AuthPasswordField({
    id,
    label,
    value,
    onChange,
    placeholder = "Minimal 8 karakter",
    error,
    helperText,
    autoComplete,
}: BaseFieldProps) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex flex-col">
            <label htmlFor={id} className="text-sm font-semibold text-[#1B2A22]">
                {label}
            </label>
            <div
                className={`mt-2 flex h-[50px] w-full items-center rounded-[12px] border bg-[#FFFDF8] pl-4 pr-3 transition-colors ${getWrapperBorderClass(Boolean(error))}`}
            >
                <input
                    id={id}
                    type={showPassword ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={Boolean(error)}
                    className="h-full w-full bg-transparent text-[15px] text-[#1B2A22] placeholder:text-[#536057]/60 focus:outline-none"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="ml-2 shrink-0 cursor-pointer px-1.5 py-1 text-xs font-semibold text-[#1F6F4A] transition-opacity hover:opacity-75"
                >
                    {showPassword ? "Tutup" : "Lihat"}
                </button>
            </div>
            <FieldMessage error={error} helperText={helperText} />
        </div>
    );
}
