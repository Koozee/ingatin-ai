import Link from "next/link";

export function FooterBrand() {
  return (
    <div className="flex flex-col">
      <Link
        href="/"
        className="w-fit font-serif text-[52px] font-normal leading-[1.05] tracking-[-0.025em] text-[#1B2A22] md:text-[60px] lg:text-[68px]"
      >
        Ingatin.ai
      </Link>

      <p className="mt-4 font-serif text-base font-normal italic leading-[1.4] text-[#1F6F4A] md:text-lg">
        Catat seadanya. Ingat pada waktunya.
      </p>

      <p className="mt-3 text-sm leading-[1.5] text-[#536057] md:text-[15px]">
        Teman kecil di WhatsApp,
        <br />
        buat hari yang lebih tertata.
      </p>
    </div>
  );
}
