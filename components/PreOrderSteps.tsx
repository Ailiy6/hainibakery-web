const steps = [
  {
    number: "01",
    title: "Pilih Produk",
    desc: "Pilih Kek Birthday RM25, Lasagna Daging atau Set Roti Pukal (minimum 30 pcs).",
  },
  {
    number: "02",
    title: "WhatsApp & Deposit 50%",
    desc: "Tekan butang tempah, isi tarikh ambil dan sahkan slot dengan bayaran deposit 50%.",
  },
  {
    number: "03",
    title: "Siap & Ambil",
    desc: "Kami bakar segar ikut jadual. Datang ambil di kedai pada masa yang dipersetujui.",
  },
];

export function PreOrderSteps() {
  return (
    <section
      id="cara-tempah"
      className="border-y border-stone-200 bg-stone-100/70"
    >
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            Cara Tempah (3 Langkah Mudah)
          </h2>
          <p className="mt-2 text-stone-600">
            Semua pengeluaran mengikut tempahan pasti supaya kualiti kekal
            segar.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-stone-200 bg-white p-6"
            >
              <span className="text-sm font-bold text-amber-700">
                Langkah {step.number}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-stone-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <strong>Polisi Tempahan:</strong> Tiada deposit = tiada adunan
          dibancuh. Kek Birthday &amp; Roti Pukal wajib ditempah
          sekurang-kurangnya <strong>2 hari awal</strong>, manakala Lasagna{" "}
          <strong>1 hari awal</strong> (kecuali stok frozen tersedia).
        </div>
      </div>
    </section>
  );
}
