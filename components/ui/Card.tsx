import Image from "next/image";
import { ICardProps } from "./types";

export function Card({icon, title, description}: ICardProps) {
    return (
        <div className="container w-full h-full rounded-lg border border-gray-50 shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/70 hover:scale-105 transition-all duration-300 ease-in-out text-center p-5 bg-linear-to-br from-cyan-50 via-slate-100 to-cyan-50">
            <div className="flex items-center justify-center">
                <Image src={icon} width={128} height={128} alt={title} />
            </div>
            <h2 className="font-extrabold text-lg mb-2">{title}</h2>
            <p className="text-gray-800 font-normal">{description}</p>
        </div>
    )
}