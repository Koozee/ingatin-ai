import { AuthButton, AuthStepper } from "../ui";

/** Step 3: Verified success confirmation matching Screen 4 design. */
export function VerifiedStepView() {
    return (
        <div className="text-center">
            <AuthStepper currentStep={3} />

            <div className="mx-auto mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#E8EDE2] text-[#1F6F4A]">
                <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M5 12.5L9.5 17L19 7.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            <h1 className="mt-5 font-serif text-[34px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1B2A22]">
                Nomor
                <br />
                terverifikasi
            </h1>

            <p className="mx-auto mt-3 max-w-[290px] text-[15px] leading-[1.55] text-[#536057]">
                Akunmu sudah siap. Yuk, lihat catatan dan pengingatmu!
            </p>

            <div className="mt-7">
                <AuthButton href="/dashboard" variant="terracotta">
                    Masuk ke dashboard
                </AuthButton>
            </div>
        </div>
    );
}
