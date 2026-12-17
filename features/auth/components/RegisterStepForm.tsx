"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import type { IRegisterFormErrors, IRegisterFormValues } from "../types";
import {
    AuthButton,
    AuthPasswordField,
    AuthPhoneField,
    AuthStepper,
    AuthTextField,
    PasswordStrengthBar,
} from "../ui";

interface RegisterStepFormProps {
    values: IRegisterFormValues;
    errors: IRegisterFormErrors;
    onChangeField: (field: keyof IRegisterFormValues, value: string) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

/** Step 1: Registration form matching Screen 1 design. */
export function RegisterStepForm({
    values,
    errors,
    onChangeField,
    onSubmit,
}: RegisterStepFormProps) {
    return (
        <div>
            <AuthStepper currentStep={1} />

            <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1F6F4A]">
                KENALAN DULU
            </p>

            <h1 className="mt-2 font-serif text-[34px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1B2A22]">
                Buat akun
            </h1>

            <p className="mt-2 text-[15px] leading-[1.5] text-[#536057]">
                Biar catatan dan pengingatmu punya tempat.
            </p>

            <form onSubmit={onSubmit} noValidate className="mt-6 flex flex-col gap-5">
                <AuthTextField
                    id="register-username"
                    label="Username"
                    value={values.username}
                    onChange={(val) => onChangeField("username", val)}
                    placeholder="contoh: nadia"
                    autoComplete="username"
                    error={errors.username}
                />

                <AuthPhoneField
                    id="register-phone"
                    label="Nomor WhatsApp"
                    value={values.phone}
                    onChange={(val) => onChangeField("phone", val)}
                    placeholder="812 3456 7890"
                    helperText="Nomor untuk chat dengan Ingatin.ai"
                    error={errors.phone}
                />

                <div>
                    <AuthPasswordField
                        id="register-password"
                        label="Password"
                        value={values.password}
                        onChange={(val) => onChangeField("password", val)}
                        placeholder="Minimal 8 karakter"
                        autoComplete="new-password"
                        error={errors.password}
                    />
                    <PasswordStrengthBar password={values.password} />
                </div>

                <AuthPasswordField
                    id="register-confirm-password"
                    label="Konfirmasi Password"
                    value={values.confirmPassword}
                    onChange={(val) => onChangeField("confirmPassword", val)}
                    placeholder="Ulangi password"
                    autoComplete="new-password"
                    error={errors.confirmPassword}
                />

                <div className="mt-1">
                    <AuthButton type="submit" variant="terracotta">
                        Daftar
                    </AuthButton>
                </div>
            </form>

            <p className="mt-5 text-center text-sm text-[#536057]">
                Sudah punya akun?{" "}
                <Link
                    href="/login"
                    className="font-semibold text-[#1F6F4A] underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                    Masuk
                </Link>
            </p>
        </div>
    );
}
