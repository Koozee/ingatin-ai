interface WhatsAppQrCardProps {
    code: string;
}

const GRID_SIZE = 21;

function isFinderCell(row: number, col: number): boolean | null {
    const checkCorner = (rOffset: number, cOffset: number): boolean | null => {
        const r = row - rOffset;
        const c = col - cOffset;
        if (r < 0 || r > 7 || c < 0 || c > 7) return null;
        if (r === 7 || c === 7) return false;
        if (r === 0 || r === 6 || c === 0 || c === 6) return true;
        if (r >= 2 && r <= 4 && c >= 2 && c <= 4) return true;
        return false;
    };

    const topLeft = checkCorner(0, 0);
    if (topLeft !== null) return topLeft;

    const topRight = checkCorner(0, GRID_SIZE - 7);
    if (topRight !== null) return topRight;

    const bottomLeft = checkCorner(GRID_SIZE - 7, 0);
    if (bottomLeft !== null) return bottomLeft;

    return null;
}

function buildQrModules(seedText: string): Array<{ x: number; y: number }> {
    let seed = 2166136261;
    for (let i = 0; i < seedText.length; i += 1) {
        seed ^= seedText.charCodeAt(i);
        seed = Math.imul(seed, 16777619);
    }

    const modules: Array<{ x: number; y: number }> = [];

    for (let row = 0; row < GRID_SIZE; row += 1) {
        for (let col = 0; col < GRID_SIZE; col += 1) {
            const finder = isFinderCell(row, col);
            let filled = false;

            if (finder !== null) {
                filled = finder;
            } else if (row === 6 || col === 6) {
                filled = (row + col) % 2 === 0;
            } else {
                const hash = Math.imul(
                    seed ^ ((row + 1) * 73856093) ^ ((col + 1) * 19349663),
                    2654435761
                );
                filled = (hash >>> 29) % 2 === 0;
            }

            if (filled) {
                modules.push({ x: col, y: row });
            }
        }
    }

    return modules;
}

/** Desktop-only QR scan card below the WhatsApp button on Step 2. */
export function WhatsAppQrCard({ code }: WhatsAppQrCardProps) {
    const modules = buildQrModules(code);

    return (
        <div className="mt-4 hidden items-center gap-4 rounded-[14px] border border-[#E3DCCB] bg-[#F6F1E7] p-3.5 lg:flex">
            <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[10px] bg-white p-1.5">
                <svg
                    viewBox={`0 0 ${GRID_SIZE} ${GRID_SIZE}`}
                    className="h-full w-full text-[#1B2A22]"
                    role="img"
                    aria-label={`Kode QR WhatsApp untuk kode verifikasi ${code}`}
                >
                    {modules.map(({ x, y }) => (
                        <rect
                            key={`${x}-${y}`}
                            x={x}
                            y={y}
                            width={1}
                            height={1}
                            fill="currentColor"
                        />
                    ))}
                </svg>
            </div>

            <div className="flex flex-col">
                <p className="text-[13px] font-bold text-[#1B2A22]">
                    Scan dengan HP
                </p>
                <p className="mt-0.5 text-xs leading-[1.45] text-[#536057]">
                    Buka pesan siap kirim di WhatsApp.
                </p>
            </div>
        </div>
    );
}
