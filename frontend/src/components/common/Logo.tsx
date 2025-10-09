import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 text-base font-semibold text-white transition-opacity hover:opacity-90"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#6f5bff] via-[#5c7bff] to-[#37c4ff] shadow-[0_8px_22px_rgba(95,123,255,0.45)]">
        ⚡
      </span>
      <span className="text-lg tracking-tight">Pulse</span>
    </Link>
  );
}
