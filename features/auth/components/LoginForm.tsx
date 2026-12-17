"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthButton, AuthPasswordField, AuthPhoneField } from "../ui";
import { sanitizeIndonesianPhone } from "../utils/auth-helpers";

interface LoginErrors {
    phone?: string;
    password?: string;
}

/** Login form matching the warm editorial Ingatin.ai auth design. */
export function LoginForm() {
    const router = useRouter();
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<LoginErrors>({});

    const handlePhoneChange = (value: string) => {
        setPhone(sanitizeIndonesianPhone(value));
        if (errors.phone) {
            setErrors((prev) => ({ ...prev, phone: undefined }));
        }
    };

    const handlePasswordChange = (value: string) => {
        setPassword(value);
        if (errors.password) {
            setErrors((prev) => ({ ...prev, password: undefined }));
        }
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors: LoginErrors = {};
        const normalizedPhone = sanitizeIndonesianPhone(phone);

        if (normalizedPhone.length < 9 || normalizedPhone.length > 13) {
            nextErrors.phone = "Masukkan nomor WhatsApp yang valid (9–13 digit).";
        }
        if (password.length < 8) {
            nextErrors.password = "Password minimal 8 karakter.";
        }

        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        router.push("/dashboard");
    };

    return (
        <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1F6F4A]">
                SENANG KAMU BALIK
            </p>

            <h1 className="mt-2 font-serif text-[34px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1B2A22]">
                Masuk
            </h1>

            <p className="mt-2 text-[15px] leading-[1.5] text-[#536057]">
                Catatan dan pengingatmu siap dilanjutkan.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
                <AuthPhoneField
                    id="login-phone"
                    label="Nomor WhatsApp"
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="812 3456 7890"
                    error={errors.phone}
                />

                <AuthPasswordField
                    id="login-password"
                    label="Password"
                    value={password}
                    onChange={handlePasswordChange}
                    placeholder="Masukkan password"
                    autoComplete="current-password"
                    error={errors.password}
                />

                <div className="-mt-1 flex justify-end">
                    <Link
                        href="#"
                        className="text-[13px] font-semibold text-[#1F6F4A] underline underline-offset-4 transition-opacity hover:opacity-80"
                    >
                        Lupa password?
                    </Link>
                </div>

                <div className="mt-1">
                    <AuthButton type="submit" variant="terracotta">
                        Masuk
                    </AuthButton>
                </div>
            </form>

            <p className="mt-5 text-center text-sm text-[#536057]">
                Belum punya akun?{" "}
                <Link
                    href="/register"
                    className="font-semibold text-[#1F6F4A] underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                    Daftar
                </Link>
            </p>
        </div>
    );
}
