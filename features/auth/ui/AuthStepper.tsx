import type { IAuthStepperProps } from "../types";

const STEPS: ReadonlyArray<{ step: 1 | 2 | 3; label: string }> = [
    { step: 1, label: "Buat akun" },
    { step: 2, label: "Verifikasi" },
    { step: 3, label: "Selesai" },
];

/** Three-step progress indicator shown at the top of the registration card. */
export function AuthStepper({ currentStep }: IAuthStepperProps) {
    return (
        <nav aria-label="Tahapan pendaftaran" className="grid grid-cols-3 gap-2.5">
            {STEPS.map(({ step, label }) => {
                const isCompletedOrActive = step <= currentStep;
                const isCurrent = step === currentStep;

                return (
                    <div key={step} className="flex flex-col items-center">
                        <div
                            className={`h-[3px] w-full rounded-full transition-colors duration-300 ${
                                isCompletedOrActive ? "bg-[#1F6F4A]" : "bg-[#E3DCCB]"
                            }`}
                        />
                        <span
                            className={`mt-2 text-center text-xs ${
                                isCurrent
                                    ? "font-semibold text-[#1F6F4A]"
                                    : "font-normal text-[#536057]"
                            }`}
                        >
                            {label}
                        </span>
                    </div>
                );
            })}
        </nav>
    );
}
