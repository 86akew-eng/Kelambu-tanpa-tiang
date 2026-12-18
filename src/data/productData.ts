export type VariantCode = 'KLK' | 'KLD' | 'KLH1';
export type PaymentMethod = 'COD' | 'TRANSFER';

export interface ProductVariant {
  code: VariantCode;
  sku: string;
  fullName: string;
  shortName: string;
  weightGrams: number;
  weightLabel: string;
  dimensions: string;
  description: string;
  atmosphereNote: string;
  stockNotice: string;
  swatchHex: string;
  swatchSoftHex: string;
  canopyTopHex: string;
  canopyMeshHex: string;
  bedSpreadHex: string;
  motifLabel: string;
  imagePath: string;
  packagingImagePath: string;
}

export const STORE_INFO = {
  brandName: 'Tokoserbaada',
  productName: 'Kelambu Kotak Modern (Size Jumbo)',
  dimensions: '200 x 200 x 180 cm',
  whatsappDisplay: '081290107346',
  whatsappInternational: '6281290107346',
  operatingHours: 'Senin – Sabtu, Pukul 08.00 – 20.00 WIB',
  heroImagePath: '/src/assets/images/kelambu_kuromi_tanpa_tiang_1797637941259.jpg',
  packagingImagePath: '/src/assets/images/kemasan_kelambu_tanpa_label_1795142606769.jpg',
};

export const PRICING = {
  normalPrice: 250000,
  codPrice: 149000,
};

export const VARIANTS: ProductVariant[] = [
  {
    code: 'KLK',
    sku: 'KLK-200',
    fullName: 'Kelambu Kotak Modern - Kuromi UNGU 200×200',
    shortName: 'Kuromi Ungu',
    weightGrams: 400,
    weightLabel: '400 gr',
    dimensions: '200 × 200 × 180 cm',
    description:
      'Tampilan nuansa ungu yang playful dan manis untuk kamar remaja maupun anak.',
    atmosphereNote: 'Nuansa Ungu Playful · Favorit Kamar Remaja & Anak',
    stockNotice: 'Stok Tersedia (Siap QC & Kirim)',
    swatchHex: '#7A49A5',
    swatchSoftHex: '#F3ECF9',
    canopyTopHex: '#8E5BB9',
    canopyMeshHex: '#B689DB',
    bedSpreadHex: '#E5D8F2',
    motifLabel: 'Motif Kuromi Ungu',
    imagePath: '/src/assets/images/kelambu_kuromi_tanpa_tiang_1797637941259.jpg',
    packagingImagePath: '/src/assets/images/kemasan_kelambu_tanpa_label_1795142606769.jpg',
  },
  {
    code: 'KLD',
    sku: 'KLD-200',
    fullName: 'Kelambu Kotak Modern – Doraemonbiru 200×200',
    shortName: 'Doraemon Biru',
    weightGrams: 400,
    weightLabel: '400 gr',
    dimensions: '200 × 200 × 180 cm',
    description:
      'Nuansa biru segar dengan karakter ikonik yang ceria dan disukai anak-anak.',
    atmosphereNote: 'Nuansa Biru Segar · Favorit Keluarga & Anak',
    stockNotice: 'Varian Terlaris — Stok Terbatas',
    swatchHex: '#2A73C5',
    swatchSoftHex: '#EBF3FC',
    canopyTopHex: '#3381D6',
    canopyMeshHex: '#72ACEB',
    bedSpreadHex: '#DCEAF9',
    motifLabel: 'Motif Doraemon Biru',
    imagePath: '/src/assets/images/kelambu_doraemon_tanpa_tiang_1797637939062.jpg',
    packagingImagePath: '/src/assets/images/kemasan_doraemon_tanpa_label_1795144161218.jpg',
  },
  {
    code: 'KLH1',
    sku: 'KLH1-200',
    fullName: 'Kelambu Kotak Modern - Hello Kitty 200×200',
    shortName: 'Hello Kitty',
    weightGrams: 370,
    weightLabel: '370 gr',
    dimensions: '200 × 200 × 180 cm',
    description:
      'Sentuhan karakter klasik yang lembut, manis, dan bikin kamar terasa makin hangat.',
    atmosphereNote: 'Nuansa Merah Muda Hangat · Motif Klasik Manis',
    stockNotice: 'Stok Tersedia (Siap QC & Kirim)',
    swatchHex: '#C84B7A',
    swatchSoftHex: '#FBEFF3',
    canopyTopHex: '#D85E8B',
    canopyMeshHex: '#EA9AB7',
    bedSpreadHex: '#F7DDE6',
    motifLabel: 'Motif Hello Kitty',
    imagePath: '/src/assets/images/kelambu_hellokitty_polos_tanpa_kaki_1797637962366.jpg',
    packagingImagePath: '/src/assets/images/kemasan_hello_kitty_polos_1795144186918.jpg',
  },
];

export const HERO_HIGHLIGHTS = [
  {
    title: 'Model Kotak Modern tanpa tiang',
    detail: 'Jatuh rapi di setiap sisi ranjang, tidak terlihat berantakan.',
  },
  {
    title: '3 Pilihan Varian Karakter Favorit',
    detail: 'Tersedia Kuromi Ungu (SKU: KLK), Doraemon Biru (SKU: KLD), dan Hello Kitty (SKU: KLH1).',
  },
];

export const PAIN_POINTS = [
  {
    index: '01',
    title: 'Tidur terganggu dengungan dan gigitan nyamuk',
    imagePath: '/src/assets/images/pain_mosquito_buzzing_1797636912068.jpg',
    imageAlt:
      'Ilustrasi orang yang terbangun dan terganggu suara dengungan nyamuk di dekat telinga saat hendak tidur.',
  },
  {
    index: '02',
    title: 'Khawatir anak dan keluarga digigit nyamuk saat tidur',
    imagePath: '/src/assets/images/pain_worried_parent_1797636912509.jpg',
    imageAlt:
      'Ilustrasi ibu yang cemas melihat anak tidur tanpa perlindungan kelambu sementara nyamuk beterbangan di sekitar kasur.',
  },
  {
    index: '03',
    title: 'Kelambu lama terasa sempit dan gampang tertarik',
    imagePath: '/src/assets/images/pain_tight_net_1797636911553.jpg',
    imageAlt:
      'Ilustrasi kelambu berukuran sempit di kasur besar yang sudutnya terangkat sehingga nyamuk bisa masuk.',
  },
  {
    index: '04',
    title: 'Kamar terlihat berantakan',
    imagePath: '/src/assets/images/pain_messy_room_1797636913067.jpg',
    imageAlt:
      'Ilustrasi kelambu model lama yang menggantung tidak rapi dan membuat kamar terlihat penuh serta berantakan.',
  },
  {
    index: '05',
    title: 'Susah cari motif yang disukai anggota keluarga',
    imagePath: '/src/assets/images/pain_boring_plain_net_1797636913081.jpg',
    imageAlt:
      'Ilustrasi ibu dan anak yang kurang tertarik melihat pilihan kelambu polos yang membosankan.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Ukurannya beneran lega buat kasur besar di rumah. Dipasang bentuk kotak jadi kelihatan rapi banget, anak-anak juga senang sama motif Doraemonnya.',
    author: 'Tantra',
    variantLabel: 'Varian KLD',
    variantCode: 'KLD' as VariantCode,
  },
  {
    quote:
      'Warna Kuromi ungunya cantik, kamar anak langsung kelihatan lebih estetik. Tidur malam juga jadi lebih tenang.',
    author: 'Raihan',
    variantLabel: 'Varian KLK',
    variantCode: 'KLK' as VariantCode,
  },
  {
    quote:
      'Pengiriman cepat dan dikemas rapi. Motif Hello Kitty sesuai pesanan, pas banget dipakai harian di kamar.',
    author: 'Dhenok',
    variantLabel: 'Varian KLH1',
    variantCode: 'KLH1' as VariantCode,
  },
];

export const FAQS = [
  {
    question: 'Apakah ukuran 200 x 200 x 180 cm muat untuk kasur ukuran besar?',
    answer:
      'Ya, ukuran ini adalah ukuran jumbo yang dirancang leluasa untuk kasur ukuran besar (seperti ukuran 180x200 maupun 200x200 cm) agar sisi kelambu tetap menutup rapi.',
  },
  {
    question: 'Bagaimana cara agar tidak salah kirim motif?',
    answer:
      'Pastikan Anda memilih varian yang tepat atau mencantumkan kode SKU pada catatan pesanan: KLK (Kuromi Ungu), KLD (Doraemon Biru), atau KLH1 (Hello Kitty).',
  },
  {
    question: 'Bagaimana cara perawatannya agar tetap awet?',
    answer:
      'Cuci secara lembut dengan tangan menggunakan detergen ringan, hindari menyikat terlalu keras, dan jemur di tempat teduh agar warna motif tetap cerah.',
  },
  {
    question: 'Apakah bisa tanya stok motif terlebih dahulu sebelum checkout?',
    answer:
      'Tentu saja! Anda bisa klik tombol WhatsApp di bawah untuk menanyakan ketersediaan stok SKU pilihan Anda sebelum memesan.',
  },
];

export const WARRANTY_ITEMS = [
  'Garansi Kirim Sesuai Varian SKU (KLK / KLD / KLH1).',
  'Garansi Pengecekan Barang sebelum paket dikirim.',
  'Layanan Bantuan Klaim (sertakan video unboxing tanpa jeda saat membuka paket untuk mempermudah proses penggantian jika terjadi kendala pengiriman).',
];

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export function buildWhatsAppStockCheckUrl(variant: ProductVariant): string {
  const message = [
    `Halo Admin ${STORE_INFO.brandName},`,
    `Saya ingin cek ketersediaan stok untuk:`,
    `- Produk: ${variant.fullName}`,
    `- Kode SKU: ${variant.sku} (${variant.code})`,
    `Apakah stoknya masih tersedia hari ini? Terima kasih.`,
  ].join('\n');

  return `https://wa.me/${STORE_INFO.whatsappInternational}?text=${encodeURIComponent(message)}`;
}

export interface AddressExtraFields {
  kel: string;
  kec: string;
  kab: string;
  prov: string;
  pos: string;
}

export function buildWhatsAppOrderMessage(params: {
  variant: ProductVariant;
  paymentMethod: PaymentMethod;
  quantity: number;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  extra: AddressExtraFields;
  orderNote: string;
}): string {
  const unitPrice = PRICING.codPrice;
  const total = unitPrice * params.quantity;
  const paymentLabel = 'COD / Bayar di Tempat (Rp 149.000/pcs) ( belum termasuk ongkir )';

  return [
    `Halo Admin ${STORE_INFO.brandName}, saya mau pesan:`,
    ``,
    `*DETAIL PRODUK*`,
    `- Produk: ${STORE_INFO.productName}`,
    `- Varian: ${params.variant.shortName}`,
    `- Kode SKU: ${params.variant.sku} (${params.variant.code})`,
    `- Berat/pcs: ${params.variant.weightLabel}`,
    `- Jumlah: ${params.quantity} pcs`,
    `- Metode Bayar: ${paymentLabel}`,
    `- Total Pesanan: ${formatRupiah(total)} ( belum termasuk ongkir )`,
    ``,
    `*DATA PENERIMA*`,
    `- Nama: ${params.customerName.trim()}`,
    `- No. WhatsApp: ${params.customerPhone.trim()}`,
    `- Alamat Lengkap: ${params.customerAddress.trim()}`,
    `- Kelurahan/Desa: ${params.extra.kel.trim()}`,
    `- Kecamatan: ${params.extra.kec.trim()}`,
    `- Kota/Kabupaten: ${params.extra.kab.trim()}`,
    `- Provinsi: ${params.extra.prov.trim()}`,
    `- Kode Pos: ${params.extra.pos.trim()}`,
    params.orderNote.trim()
      ? `- Catatan: ${params.orderNote.trim()}`
      : `- Catatan: Pastikan kirim sesuai SKU ${params.variant.code}`,
  ].join('\n');
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappInternational}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppQuickChatUrl(): string {
  const text =
    'Halo Admin Tokoserbaada, saya mau pesan Kelambu Kotak Modern Jumbo (200x200 cm) - COD Rp 149.000 ( belum termasuk ongkir ).\n\n' +
    'Varian (Ungu / Doraemon / Hello Kitty): \n' +
    'Jumlah: \n' +
    'Nama penerima: \n' +
    'No. WhatsApp: \n' +
    'Alamat lengkap (jalan, RT/RW, no. rumah): \n' +
    'Kelurahan/Desa: \n' +
    'Kecamatan: \n' +
    'Kota/Kabupaten: \n' +
    'Provinsi: \n' +
    'Kode pos: \n' +
    'Patokan lokasi (opsional): ';
  return `https://wa.me/${STORE_INFO.whatsappInternational}?text=${encodeURIComponent(text)}`;
}
