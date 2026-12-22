import { STORE_INFO } from "@/data/menuData";

export function buildWaLink(
  baseMessage: string,
  includeOrderTemplate = true,
): string {
  const fullText = includeOrderTemplate
    ? `${baseMessage}\n\n- Nama Pembeli:\n- Tarikh & Masa Ambil:\n- Kuantiti:`
    : baseMessage;

  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(fullText)}`;
}
