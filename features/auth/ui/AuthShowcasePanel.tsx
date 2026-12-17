import Link from "next/link";

/** Left-side forest-green brand & product preview panel shown on desktop viewports. */
export function AuthShowcasePanel() {
    return (
        <aside className="hidden bg-[#1F6F4A] px-10 py-12 lg:flex lg:min-h-screen lg:flex-col lg:justify-between xl:px-16 xl:py-14">
            <Link
                href="/"
                className="w-fit font-serif text-[28px] font-normal leading-none tracking-[-0.02em] text-[#FFFDF8]"
            >
                Ingatin.ai
            </Link>

            <div className="my-auto w-full max-w-[420px] py-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFFDF8]/85">
                    CATAT SEADANYA. INGAT PADA WAKTUNYA.
                </p>

                <h2 className="mt-4 font-serif text-[40px] font-normal leading-[1.12] tracking-[-0.02em] text-[#FFFDF8] xl:text-[46px]">
                    Dari chat biasa,
                    <br />
                    jadi catatan rapi.
                </h2>

                <div className="mt-7 rounded-[20px] bg-[#FFFDF8] p-6 shadow-[0_8px_28px_rgba(0,0,0,0.08)]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1F6F4A]">
                        DARI WHATSAPP KAMU
                    </p>

                    <hr className="my-3.5 border-0 border-t border-[#E3DCCB]" />

                    <div className="rounded-[12px] bg-[#E8EDE2] px-4 py-3.5">
                        <p className="text-sm leading-[1.5] text-[#1B2A22]">
                            ingetin besok jam 2 siang rapat sama klien
                        </p>
                        <p className="mt-2 font-mono text-[11px] text-[#536057]">
                            09.41 · Kamu
                        </p>
                    </div>

                    <div className="mt-3.5 flex items-center gap-1.5 text-xs font-semibold text-[#1F6F4A]">
                        <span aria-hidden="true">↓</span>
                        <span>Dirapikan jadi catatan</span>
                    </div>

                    <div className="mt-3 rounded-[14px] border border-[#E3DCCB] bg-[#FFFDF8] p-4">
                        <div className="rounded-[8px] bg-[#E8EDE2] px-3 py-1.5 text-xs font-medium text-[#1F6F4A]">
                            Pekerjaan
                        </div>
                        <p className="mt-3 font-serif text-[22px] font-normal leading-[1.2] text-[#1B2A22]">
                            Rapat klien
                        </p>
                        <div className="mt-3 rounded-[8px] bg-[#F6F1E7] px-3 py-2 font-mono text-xs text-[#1F6F4A]">
                            Besok 14.00
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-[#FFFDF8]/25 pt-4">
                <p className="text-xs text-[#FFFDF8]/80">
                    Asisten catatan &amp; pengingat di WhatsApp
                </p>
            </div>
        </aside>
    );
}
