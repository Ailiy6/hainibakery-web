import { MessageCircle } from "lucide-react";
import { STORE_INFO } from "@/data/menuData";
import { buildWaLink } from "@/utils/whatsappHelper";

export function FloatingWA() {
  const waUrl = buildWaLink(
    `Salam ${STORE_INFO.name}, saya nak buat tempahan.`,
    false,
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp ${STORE_INFO.name}`}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-emerald-700"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
