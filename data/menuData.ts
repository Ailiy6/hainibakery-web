export type Product = {
  id: string;
  name: string;
  priceLabel: string;
  description: string;
  badge: string;
  leadTime: string;
  image?: string;
  waMessage: string;
};

export const STORE_INFO = {
  name: "Haini Bakery",
  locationLabel: "Sungai Petani, Kedah",
  address:
    "3A, Jalan PKS A, Pusat Komersial Saujana, 08000 Sungai Petani, Kedah",
  whatsappNumber: "601169416634", // Ganti dengan nombor kedai sebenar
  phoneDisplay: "011-6941 6634", // (Pilihan) tukar ikut nombor sebenar
  mapsUrl: "https://maps.app.goo.gl/55jcgk1bQxJ7DnSE6",
  openingHours: "Ahad – Jumaat, 12:00 PM – 7:00 PM (Sabtu Tutup • Pre-Order)", // Ganti waktu operasi sebenar
};

export const products: Product[] = [
  {
    id: "kek-jimat",
    name: "Kek Birthday Jimat 6 Inci",
    priceLabel: "RM25",
    description:
      "Kek span gebu salut fresh cream simple & sedap. Pilihan terbaik untuk sambutan hari jadi bajet jimat.",
    badge: "Paling Laku",
    leadTime: "Tempah 2 hari awal • Deposit 50%",
    image: "/images/kek-birthday.jpg", // Bila gambar dah ada: "/images/kek-birthday.jpg"
    waMessage:
      "Salam Haini Bakery, saya nak tempah Kek Birthday Jimat 6 Inci (RM25).",
  },
  {
    id: "lasagna-daging",
    name: "Lasagna Daging Premium",
    priceLabel: "RM18", // Ganti harga sebenar lasagna
    description:
      "Lasagna home-made dengan lapisan daging tebal & keju melimpah. Boleh pilih Frozen atau Hot Bake.",
    badge: "Specialty",
    leadTime: "Tempah 1 hari awal / stok frozen",
    image: "/images/lasagna.jpg", // Bila gambar dah ada: "/images/lasagna.jpg"
    waMessage: "Salam Haini Bakery, saya nak tempah Lasagna Daging Premium.",
  },
  {
    id: "roti-pukal",
    name: "Set Roti Pukal & Katering",
    priceLabel: "Mula RM2.50 / pc",
    description:
      "Pilihan roti sosej, garlic, cream & aneka roti segar (RM2.50 – RM4.00). Sesuai untuk kenduri, mesyuarat & sedekah.",
    badge: "Min 30 Pcs",
    leadTime: "Tempah 2 hari awal • Deposit 50%",
    image: "/images/roti-pukal.jpg", // Bila gambar dah ada: "/images/roti-pukal.jpg"
    waMessage:
      "Salam Haini Bakery, saya nak buat tempahan Roti Pukal (Minimum 30 pcs).",
  },
];
