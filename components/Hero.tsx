import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { STORE_INFO } from "@/data/menuData";
import { buildWaLink } from "@/utils/whatsappHelper";

export function Hero() {
  const waUrl = buildWaLink(
    `Salam ${STORE_INFO.name}, saya nak buat tempahan pre-order.`,
  );

  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-stone-900">
      {/* Gambar Latar Belakang */}
      <img
        src="/images/hero-bakery.jpg"
        alt="Kek Birthday, Lasagna Daging dan Set Roti Pukal Haini Bakery"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Lapisan Gelap (Scrim) Supaya Teks Jelas Dibaca */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-stone-950/70 md:bg-transparent md:bg-linear-to-r md:from-stone-950/90 md:via-stone-950/70 md:to-stone-950/25"
      />

      {/* Kandungan Utama */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          <Badge className="mb-4 bg-amber-100 text-amber-950 hover:bg-amber-100">
            100% Bake-on-Demand • {STORE_INFO.locationLabel}
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Kek Birthday Jimat RM25, Lasagna Premium &amp; Roti Pukal Segar
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
            Dibakar segar mengikut tempahan pasti supaya setiap biji kek,
            lasagna dan set roti katering sampai panas, kemas dan berbaloi.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-emerald-600 text-white hover:bg-emerald-700"
            >
              <a href={waUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Tempah di WhatsApp
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
            >
              <a href="#menu">
                Lihat Menu Utama
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-200">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Deposit 50% untuk kunci slot
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Minimum roti pukal 30 pcs
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Sesuai untuk majlis &amp; sedekah
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
