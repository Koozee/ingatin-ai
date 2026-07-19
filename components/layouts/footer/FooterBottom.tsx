export function FooterBottom() {
  return (
    <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-600 text-xs">
      <p>© {new Date().getFullYear()} Ingatin AI. Hak cipta dilindungi.</p>
      <p className="flex items-center gap-1">
        Dibuat dengan <span className="text-cyan-400 mx-1">♥</span> di Indonesia
        🇮🇩
      </p>
    </div>
  );
}
