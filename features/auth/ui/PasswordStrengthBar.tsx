import { evaluatePasswordStrength } from "../utils/auth-helpers";

interface PasswordStrengthBarProps {
    password: string;
}

const SEGMENTS = [1, 2, 3, 4] as const;

/** Segmented 4-bar password strength meter with live Indonesian status label. */
export function PasswordStrengthBar({ password }: PasswordStrengthBarProps) {
    const strength = evaluatePasswordStrength(password);

    return (
        <div className="mt-3">
            <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                {SEGMENTS.map((segment) => {
                    const isFilled = segment <= strength.score;
                    return (
                        <div
                            key={segment}
                            className={`h-[3px] rounded-full transition-colors duration-200 ${
                                isFilled ? strength.barColorClass : "bg-[#E3DCCB]"
                            }`}
                        />
                    );
                })}
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-[#536057]">Kekuatan password</span>
                <span className={`font-medium ${strength.labelColorClass}`}>
                    {strength.label}
                </span>
            </div>
        </div>
    );
}
