import { IListReminderProps } from "./types";

export function ListReminder({
    description,
    info,
    typeortime,
    dataAnim,
}: IListReminderProps) {
    return (
        <div
            data-anim={dataAnim}
            className="flex items-center justify-between gap-3 border-b border-[#E3DCCB] py-3 last:border-b-0"
        >
            <div className="flex flex-col gap-0.5">
                <p className="text-sm font-semibold text-gray-900">{description}</p>
                <p className="text-xs text-gray-500">{info}</p>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                {typeortime}
            </span>
        </div>
    );
}
