import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STORE_INFO } from "@/data/menuData";
import { buildWaLink } from "@/utils/whatsappHelper";

export function LocationSection() {
  const waUrl = buildWaLink(
    `Salam ${STORE_INFO.name}, boleh kongsikan lokasi tepat untuk ambil tempahan?`,
    false,
  );

  return (
    <section id="lokasi" className="mx-auto max-w-5xl px-4 py-16">
      <div className="grid items-center gap-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-stone-900">
            Lokasi &amp; Waktu Pengambilan
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Pengambilan tempahan dibuat di {STORE_INFO.name},{" "}
            {STORE_INFO.locationLabel}. Sila sahkan masa ambil melalui WhatsApp
            sebelum datang.
          </p>

          <div className="mt-5 space-y-3 text-sm text-stone-700">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>{STORE_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>{STORE_INFO.openingHours}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <a
                href={`tel:+${STORE_INFO.whatsappNumber}`}
                className="transition hover:text-stone-900 hover:underline"
              >
                {STORE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-stone-300"
          >
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin className="h-4 w-4" />
              Buka di Google Maps
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            className="bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Tanya Arah via WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
