import { beforeAfterReminders } from "../features-data";
import { ListReminder, SectionHeader, SectionWrapper, SimpleChat } from "../ui";

export function BeforeAfterSection() {
    return (
        <SectionWrapper
            id="before-after"
            bg="ivory"
            containerClassName="flex flex-col gap-9 md:gap-12 lg:gap-14"
        >
            <div
                data-anim="ba-header"
                className="flex flex-col gap-4 lg:grid lg:grid-cols-12 lg:items-end lg:gap-10"
            >
                <SectionHeader
                    eyebrow="01/ Dari Berantakan Jadi Beres"
                    title="Isi kepala boleh ramai. Catatan nggak harus."
                    className="lg:col-span-7"
                    titleClassName="max-w-lg"
                />
                <p className="text-base leading-[1.55] text-[#536057] lg:col-span-5 lg:pb-1 lg:text-[17px]">
                    Ide, janji, dan daftar belanja sering nyampur di satu chat. Biar{" "}
                    <span className="font-semibold text-[#1F6F4A]">ingatin.ai</span> yang misahin, kamu lanjut jalanin harimu.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
                {/* before */}
                <div
                    data-anim="ba-before"
                    className="flex flex-col justify-between gap-5 rounded-[20px] bg-[#F6F1E7] p-6 md:p-8"
                >
                    <div className="flex flex-col gap-5">
                        <h4 className="font-bold text-[#1F6F4A]">Sebelum / Nyampur di Chat</h4>
                        <div className="flex flex-col">
                            <SimpleChat
                                message="jumat jam 9 kirim proposal ya. eh bayar listrik tgl 20 jam 9. ide konten: kerja dari kafe. nanti sore beli kopi juga"
                                time="10.08"
                            />
                        </div>
                    </div>
                    <p className="text-base italic text-[#536057] md:text-lg">
                        &ldquo;Tadi aku nyatetnya di mana, ya?&rdquo;
                    </p>
                </div>

                {/* after */}
                <div
                    data-anim="ba-after"
                    className="flex flex-col gap-3 rounded-[20px] border border-[#E3DCCB] bg-[#FFFDF8] p-6 md:p-8"
                >
                    <h4 className="font-bold text-[#1F6F4A]">Sesudah / Semua ada tempatnya</h4>
                    <div className="flex flex-col">
                        {beforeAfterReminders.map((item) => (
                            <ListReminder key={item.description} {...item} dataAnim="ba-row" />
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
