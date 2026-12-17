export type AuthRegisterStep = "register" | "verify" | "expired" | "verified";

export interface IRegisterFormValues {
    username: string;
    phone: string;
    password: string;
    confirmPassword: string;
}

export type IRegisterFormErrors = Partial<Record<keyof IRegisterFormValues, string>>;

export type PasswordStrengthScore = 0 | 1 | 2 | 3 | 4;

export interface IPasswordStrength {
    score: PasswordStrengthScore;
    label: string;
    barColorClass: string;
    labelColorClass: string;
}

export interface IAuthStepperProps {
    currentStep: 1 | 2 | 3;
}

export type AuthButtonVariant = "terracotta" | "forest";
