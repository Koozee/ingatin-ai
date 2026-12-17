"use client";

import gsap from "gsap";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type {
    AuthRegisterStep,
    IRegisterFormErrors,
    IRegisterFormValues,
} from "../types";
import {
    buildWhatsAppVerificationUrl,
    DEFAULT_VERIFICATION_CODE,
    generateVerificationCode,
    sanitizeIndonesianPhone,
    VERIFICATION_TTL_SECONDS,
} from "../utils/auth-helpers";
import { RegisterStepForm } from "./RegisterStepForm";
import { VerifiedStepView } from "./VerifiedStepView";
import { VerifyExpiredView } from "./VerifyExpiredView";
import { VerifyStepView } from "./VerifyStepView";

interface RegisterFlowProps {
    initialStep?: AuthRegisterStep;
}

/** Interactive 3-step registration & WhatsApp verification orchestrator. */
export function RegisterFlow({ initialStep = "register" }: RegisterFlowProps) {
    const [step, setStep] = useState<AuthRegisterStep>(initialStep);
    const [values, setValues] = useState<IRegisterFormValues>({
        username: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState<IRegisterFormErrors>({});
    const [code, setCode] = useState<string>(DEFAULT_VERIFICATION_CODE);
    const [secondsLeft, setSecondsLeft] = useState<number>(
        initialStep === "expired" ? 0 : VERIFICATION_TTL_SECONDS
    );

    const stepContainerRef = useRef<HTMLDivElement>(null);
    const verifyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const activeStep: AuthRegisterStep =
        step === "verify" && secondsLeft <= 0 ? "expired" : step;

    useEffect(() => {
        if (activeStep !== "verify") return;

        const timer = setInterval(() => {
            setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
        }, 1000);

        return () => clearInterval(timer);
    }, [activeStep]);

    useEffect(() => {
        return () => {
            if (verifyTimeoutRef.current) {
                clearTimeout(verifyTimeoutRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const el = stepContainerRef.current;
        if (!el) return;

        const mm = gsap.matchMedia(el);
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(
                el,
                { y: 10, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.35,
                    ease: "power2.out",
                    clearProps: "transform,opacity",
                }
            );
        });

        return () => mm.revert();
    }, [activeStep]);

    const clearPendingVerification = () => {
        if (verifyTimeoutRef.current) {
            clearTimeout(verifyTimeoutRef.current);
            verifyTimeoutRef.current = null;
        }
    };

    const handleFieldChange = (
        field: keyof IRegisterFormValues,
        value: string
    ) => {
        setValues((prev) => ({
            ...prev,
            [field]: field === "phone" ? sanitizeIndonesianPhone(value) : value,
        }));
        setErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const validateForm = (): boolean => {
        const nextErrors: IRegisterFormErrors = {};
        const trimmedUsername = values.username.trim();
        const normalizedPhone = sanitizeIndonesianPhone(values.phone);

        if (trimmedUsername.length < 3) {
            nextErrors.username = "Username minimal 3 karakter.";
        }
        if (normalizedPhone.length < 9 || normalizedPhone.length > 13) {
            nextErrors.phone = "Masukkan nomor WhatsApp yang valid (9–13 digit).";
        }
        if (values.password.length < 8) {
            nextErrors.password = "Password minimal 8 karakter.";
        }
        if (!values.confirmPassword) {
            nextErrors.confirmPassword = "Konfirmasi password wajib diisi.";
        } else if (values.confirmPassword !== values.password) {
            nextErrors.confirmPassword = "Password tidak cocok.";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!validateForm()) return;

        clearPendingVerification();
        setCode(generateVerificationCode());
        setSecondsLeft(VERIFICATION_TTL_SECONDS);
        setStep("verify");
    };

    const handleOpenWhatsApp = () => {
        const url = buildWhatsAppVerificationUrl(code);
        window.open(url, "_blank", "noopener,noreferrer");

        clearPendingVerification();
        verifyTimeoutRef.current = setTimeout(() => {
            setStep("verified");
        }, 2500);
    };

    const handleResend = () => {
        clearPendingVerification();
        setCode(generateVerificationCode());
        setSecondsLeft(VERIFICATION_TTL_SECONDS);
        setStep("verify");
    };

    const handleEditPhone = () => {
        clearPendingVerification();
        setStep("register");
    };

    return (
        <div ref={stepContainerRef}>
            {activeStep === "register" && (
                <RegisterStepForm
                    values={values}
                    errors={errors}
                    onChangeField={handleFieldChange}
                    onSubmit={handleSubmit}
                />
            )}

            {activeStep === "verify" && (
                <VerifyStepView
                    code={code}
                    secondsLeft={secondsLeft}
                    onOpenWhatsApp={handleOpenWhatsApp}
                    onResend={handleResend}
                    onEditPhone={handleEditPhone}
                />
            )}

            {activeStep === "expired" && (
                <VerifyExpiredView
                    code={code}
                    onResend={handleResend}
                    onEditPhone={handleEditPhone}
                />
            )}

            {activeStep === "verified" && <VerifiedStepView />}
        </div>
    );
}
