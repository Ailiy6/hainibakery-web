import { Cake, Flame, MessageCircle, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { products } from "@/data/menuData";
import { buildWaLink } from "@/utils/whatsappHelper";

function ProductFallbackIcon({ id }: { id: string }) {
  if (id === "kek-jimat") return <Cake className="h-10 w-10 text-amber-700" />;
  if (id === "lasagna-daging")
    return <Flame className="h-10 w-10 text-orange-700" />;
  return <Package className="h-10 w-10 text-stone-700" />;
}

export function MenuSection() {
  return (
    <section id="menu" className="mx-auto max-w-5xl px-4 py-16">
      <div className="max-w-xl">
        <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
          3 Pilihan Utama Kami
        </h2>
        <p className="mt-2 text-stone-600">
          Pilih produk dan terus hantar butiran tempahan ke WhatsApp kedai.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {products.map((product) => {
          const waUrl = buildWaLink(product.waMessage);

          return (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full bg-amber-100/70">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                    <ProductFallbackIcon id={product.id} />
                    <span className="text-xs font-medium text-stone-600">
                      Tambah gambar di public/images/
                    </span>
                  </div>
                )}

                <Badge className="absolute left-3 top-3 bg-stone-900 text-white hover:bg-stone-900">
                  {product.badge}
                </Badge>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold leading-snug text-stone-900">
                  {product.name}
                </h3>

                <p className="mt-1 text-xl font-bold text-amber-800">
                  {product.priceLabel}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {product.description}
                </p>

                <p className="mt-4 rounded-lg bg-stone-100 px-3 py-2 text-xs font-medium text-stone-700">
                  {product.leadTime}
                </p>

                <div className="mt-auto pt-5">
                  <Button
                    asChild
                    className="w-full bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    <a href={waUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" />
                      Tempah Sekarang
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
