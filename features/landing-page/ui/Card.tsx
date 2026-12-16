import { ICardProps } from "./types";

export function Card({ title, description, time, dataAnim }: ICardProps) {
    return (
        <div
            data-anim={dataAnim}
            className="flex h-full flex-col justify-between gap-2 rounded-2xl border border-[#E3DCCB] p-5"
        >
            <p className="h-auto w-full rounded-xl bg-green-100 px-4 py-2 text-green-800">
                {title}
            </p>
            <p className="h-auto w-full px-4 py-2">{description}</p>
            <p className="h-auto w-full rounded-xl bg-[#F6F1E7] px-4 py-2 text-green-800">
                {time}
            </p>
        </div>
    );
}
