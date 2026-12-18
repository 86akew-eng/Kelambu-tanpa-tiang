import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Lock,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CanopyPreviewCard } from './components/CanopyPreviewCard';
import { OrderDrawer } from './components/OrderDrawer';
import { TopNavBar } from './components/TopNavBar';
import {
  FAQS,
  HERO_HIGHLIGHTS,
  PAIN_POINTS,
  PRICING,
  PaymentMethod,
  STORE_INFO,
  TESTIMONIALS,
  VARIANTS,
  VariantCode,
  WARRANTY_ITEMS,
  buildWhatsAppQuickChatUrl,
  buildWhatsAppStockCheckUrl,
  formatRupiah,
} from './data/productData';

export default function App() {
  const [selectedVariantCode, setSelectedVariantCode] = useState<VariantCode>('KLK');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImageError, setHeroImageError] = useState(false);

  useEffect(() => {
    setHeroImageError(false);
  }, [selectedVariantCode]);

  const activeVariant =
    VARIANTS.find((v) => v.code === selectedVariantCode) || VARIANTS[0];

  const activePrice = PRICING.codPrice;

  const openOrderForVariant = (code?: VariantCode, method?: PaymentMethod) => {
    if (code) setSelectedVariantCode(code);
    if (method) setPaymentMethod(method);
    setIsDrawerOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F5] text-[#231F20] pb-16 md:pb-0">
      <TopNavBar onOpenOrderDrawer={() => setIsDrawerOpen(true)} />

      <main>
        {/* 1. HERO SECTION WITH INLINE ORDER FORM */}
        <section className="border-b border-[#231F20]/10 bg-[#FAF8F5]">
          <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left Copy Column + Inline Order Form */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div className="space-y-5">
                  <p className="text-xs font-medium tracking-wide text-[#5E5658]">
                    {STORE_INFO.brandName} · Kelambu Kotak Modern · Size Jumbo 200 × 200 × 180 cm
                  </p>

                  <h1
                    className="font-display font-semibold tracking-tight text-[#231F20] [text-wrap:balance]"
                    style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)', lineHeight: 1.12 }}
                  >
                    Tidur Nyenyak Bebas Nyamuk &amp; Kamar Makin Estetik dengan Kelambu Kotak Jumbo!
                  </h1>

                  <p className="max-w-xl text-base leading-relaxed text-[#5E5658]">
                    Ukuran super lega 200 x 200 x 180 cm yang pas untuk kasur besar, desain kotak
                    modern yang rapi, plus 3 pilihan motif karakter favorit yang bikin suasana
                    kamar makin nyaman.
                  </p>

                  {/* Keunggulan Utama */}
                  <ul className="space-y-3 pt-1">
                    {HERO_HIGHLIGHTS.map((item) => (
                      <li key={item.title} className="flex items-start gap-3">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#8E3A69]/12 text-[#8E3A69]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <p className="text-sm leading-relaxed text-[#231F20]">
                          <span className="font-semibold">{item.title}</span> —{' '}
                          <span className="text-[#5E5658]">{item.detail}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Variant Switcher + COD Price + Inline Order Form */}
                <div className="mt-8 space-y-4 border-t border-[#231F20]/10 pt-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#5E5658]">
                      <span>Varian Aktif Ditampilkan:</span>
                      <span className="font-mono font-semibold text-[#231F20]">
                        {activeVariant.sku} · {activeVariant.weightLabel}
                      </span>
                    </div>
                    <div
                      className="grid grid-cols-3 gap-2"
                      role="group"
                      aria-label="Pilih varian aktif di Hero"
                    >
                      {VARIANTS.map((variant) => {
                        const isCurrent = variant.code === selectedVariantCode;
                        return (
                          <button
                            key={variant.code}
                            type="button"
                            onClick={() => setSelectedVariantCode(variant.code)}
                            className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                              isCurrent
                                ? 'border-[#8E3A69] bg-white text-[#8E3A69] ring-1 ring-[#8E3A69]'
                                : 'border-[#231F20]/15 bg-white text-[#5E5658] hover:border-[#231F20]/30 hover:text-[#231F20]'
                            }`}
                          >
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: variant.swatchHex }}
                              aria-hidden="true"
                            />
                            <span className="truncate">{variant.shortName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <div className="text-[#5E5658]">
                      Harga COD:{' '}
                      <span className="font-mono text-lg font-bold tabular-nums text-[#8E3A69]">
                        {formatRupiah(PRICING.codPrice)}
                      </span>{' '}
                      <span className="text-xs text-[#5E5658]">
                        ( belum termasuk ongkir )
                      </span>
                    </div>
                  </div>

                  <div id="form-order" style={{ scrollMarginTop: '5rem' }}>
                    <OrderDrawer
                      inline
                      selectedVariantCode={selectedVariantCode}
                      onSelectVariant={setSelectedVariantCode}
                      paymentMethod={paymentMethod}
                      onSelectPaymentMethod={setPaymentMethod}
                    />
                  </div>
                </div>
              </div>

              {/* Right Reference Bedroom Canopy Visual + 3-Variant Switcher + Small Unlabelled Packaging Visual */}
              <div className="lg:col-span-6 lg:sticky lg:top-24">
                <div className="relative aspect-[4/3] min-h-[340px] lg:h-[540px] lg:w-full overflow-hidden rounded-2xl border border-[#231F20]/10 bg-[#F2EDE7]">
                  {!heroImageError ? (
                    <img
                      key={activeVariant.code}
                      src={activeVariant.imagePath}
                      alt={`Visualisasi ${activeVariant.fullName} terpasang rapi di kamar tidur`}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImageError(true)}
                      className="h-full w-full object-cover transition-opacity duration-200"
                    />
                  ) : (
                    <div className="flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center">
                      <CanopyPreviewCard variant={activeVariant} />
                    </div>
                  )}

                  {/* Small Unlabelled Packaging Visual Inset (top-right) */}
                  <div className="absolute right-3.5 top-3.5 w-24 overflow-hidden rounded-xl border-2 border-white bg-white shadow-md sm:right-4 sm:top-4 sm:w-28">
                    <div className="aspect-square w-full overflow-hidden bg-[#F2EDE7]">
                      <img
                        key={`pkg-${activeVariant.code}`}
                        src={activeVariant.packagingImagePath}
                        alt={`Tampilan kemasan lipat praktis ${activeVariant.shortName} tanpa label`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="bg-white/95 px-2 py-1 text-center text-[10px] font-semibold text-[#231F20]">
                      Kemasan Lipat
                    </div>
                  </div>

                  {/* Measured bottom scrim with 3-variant visual switcher */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#231F20]/90 via-[#231F20]/55 to-transparent p-4 pt-12 text-white sm:p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <p className="text-xs font-medium text-white/80">
                          Visual Varian Aktif ·{' '}
                          <span className="font-mono">{activeVariant.sku}</span>
                        </p>
                        <p className="mt-0.5 text-sm font-semibold">
                          {activeVariant.shortName} · Jatuh rapi 200 × 200 cm
                        </p>
                      </div>

                      {/* 3-Variant Visual Thumbnails */}
                      <div
                        className="flex flex-wrap items-center gap-2"
                        role="group"
                        aria-label="Ganti visual varian kelambu"
                      >
                        {VARIANTS.map((variant) => {
                          const isCurrent = variant.code === selectedVariantCode;
                          return (
                            <button
                              key={variant.code}
                              type="button"
                              onClick={() => {
                                setHeroImageError(false);
                                setSelectedVariantCode(variant.code);
                              }}
                              className={`group flex items-center gap-1.5 rounded-lg border px-2 py-1 text-left transition-all duration-150 cursor-pointer ${
                                isCurrent
                                  ? 'border-white bg-white text-[#231F20]'
                                  : 'border-white/30 bg-[#231F20]/60 text-white hover:bg-[#231F20]/85'
                              }`}
                            >
                              <img
                                src={variant.imagePath}
                                alt={variant.shortName}
                                referrerPolicy="no-referrer"
                                className="h-6 w-8 rounded object-cover shrink-0"
                              />
                              <span className="text-[11px] font-semibold whitespace-nowrap">
                                {variant.shortName}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column summary strip below hero split */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#231F20]/10 pt-8 lg:grid-cols-4 lg:gap-6">
              <div>
                <div className="text-xs text-[#5E5658]">Dimensi Jumbo</div>
                <div className="mt-1 font-mono text-base font-semibold tabular-nums text-[#231F20]">
                  200 × 200 × 180 cm
                </div>
              </div>
              <div>
                <div className="text-xs text-[#5E5658]">Pilihan Kode SKU</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#231F20]">
                  KLK · KLD · KLH1
                </div>
              </div>
              <div>
                <div className="text-xs text-[#5E5658]">Harga COD</div>
                <div className="mt-1 font-mono text-base font-semibold tabular-nums text-[#8E3A69]">
                  Rp 149.000
                </div>
                <div className="mt-0.5 text-[11px] text-[#5E5658]">
                  ( belum termasuk ongkir )
                </div>
              </div>
              <div>
                <div className="text-xs text-[#5E5658]">Jaminan Pengiriman</div>
                <div className="mt-1 text-base font-semibold text-[#231F20]">
                  Cek Fisik &amp; SKU Sebelum Kirim
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FLOATING TRUST BAR */}
        <div
          aria-label="Jaminan Kepercayaan Tokoserbaada"
          className="relative z-10 -mt-8 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 divide-y divide-[#231F20]/10 rounded-2xl border border-[#231F20]/10 bg-white shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="flex items-center gap-4 px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#8E3A69]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#231F20]">
                  100% Quality Checked
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5E5658]">
                  Cek fisik, ukuran &amp; kode SKU (KLK/KLD/KLH1) sebelum kirim
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#8E3A69]">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#231F20]">
                  Fast Shipping
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5E5658]">
                  Gratis bubble wrap berlapis &amp; proses kirim cepat Senin–Sabtu
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#8E3A69]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#231F20]">
                  Secure Payment
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5E5658]">
                  Bayar di tempat (COD) saat paket tiba, lebih aman
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. MASALAH PASAR */}
        <section className="border-b border-[#231F20]/10 bg-white -mt-8 pt-8">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#8E3A69]">
                Masalah Tidur di Rumah
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#231F20] sm:text-3xl [text-wrap:balance]">
                Pernah Mengalami Hal Ini Saat Malam Hari di Kamar?
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PAIN_POINTS.map((point) => (
                <article
                  key={point.index}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#231F20]/10 bg-[#FAF8F5]"
                >
                  <div className="px-6 pt-6 pb-3">
                    <div className="font-mono text-xs font-semibold tabular-nums text-[#8E3A69]">
                      {point.index}
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold leading-snug text-[#231F20]">
                      {point.title}
                    </h3>
                  </div>
                  <div className="mt-auto px-3 pb-3">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#FAF8F5]">
                      <img
                        src={point.imagePath}
                        alt={point.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. SOLUSI YANG DITAWARKAN & 3 PILIHAN VARIAN */}
        <section id="varian" className="border-b border-[#231F20]/10 bg-[#FAF8F5]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#8E3A69]">
                  Solusi Nyaman untuk Kamar Keluarga
                </p>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#231F20] sm:text-3xl [text-wrap:balance]">
                  Saatnya Beralih ke Kelambu Kotak Modern Ukuran Jumbo!
                </h2>
                <p className="text-base leading-relaxed text-[#5E5658]">
                  Hadirkan perlindungan tidur yang lebih lega sekaligus mempercantik tampilan
                  kamar Anda. Kelambu Kotak Modern (Size Jumbo 200 x 200 x 180 cm) dirancang
                  dengan bentuk kotak yang simetris sehingga menutup area kasur dengan rapi dari
                  berbagai sisi.
                </p>
              </div>

              {/* Interactive quick filter tabs */}
              <div
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#231F20]/10 bg-[#F2EDE7] p-1 self-start"
                role="tablist"
                aria-label="Pilih Varian Kelambu"
              >
                {VARIANTS.map((variant) => {
                  const isActive = variant.code === selectedVariantCode;
                  return (
                    <button
                      key={variant.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedVariantCode(variant.code)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#231F20] shadow-xs'
                          : 'text-[#5E5658] hover:text-[#231F20]'
                      }`}
                    >
                      {variant.shortName} ({variant.code})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Variant Cards */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {VARIANTS.map((variant, idx) => {
                const isSelected = variant.code === selectedVariantCode;
                return (
                  <article
                    key={variant.code}
                    onClick={() => setSelectedVariantCode(variant.code)}
                    className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#8E3A69] ring-1 ring-[#8E3A69]'
                        : 'border-[#231F20]/10 hover:border-[#231F20]/25'
                    }`}
                  >
                    <div>
                      <CanopyPreviewCard variant={variant} />

                      <div className="mt-4 space-y-2">
                        <div className="flex items-center gap-2 text-xs text-[#5E5658]">
                          <span className="font-mono font-semibold text-[#231F20]">
                            SKU: {variant.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{variant.weightLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{variant.stockNotice}</span>
                        </div>

                        <h3 className="text-lg font-semibold text-[#231F20]">
                          {idx + 1}. {variant.shortName}
                        </h3>

                        <p className="text-sm leading-relaxed text-[#5E5658]">
                          {variant.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-[#231F20]/10 pt-4 space-y-3">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="text-[#5E5658]">Harga COD</span>
                        <div className="text-right">
                          <span className="font-mono font-semibold tabular-nums text-[#231F20]">
                            {formatRupiah(PRICING.codPrice)}
                          </span>
                          <div className="text-[11px] text-[#5E5658]">
                            ( belum termasuk ongkir )
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openOrderForVariant(variant.code, paymentMethod);
                        }}
                        className={`flex min-h-11 w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#8E3A69] text-white hover:bg-[#742D55]'
                            : 'border border-[#231F20]/15 bg-[#FAF8F5] text-[#231F20] hover:bg-[#F2EDE7]'
                        }`}
                      >
                        Pesan Varian {variant.code}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. SPESIFIKASI & KELENGKAPAN PRODUK */}
        <section className="border-b border-[#231F20]/10 bg-[#FAF8F5]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#8E3A69]">
                Detail Produk &amp; Kelengkapan
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#231F20] sm:text-3xl [text-wrap:balance]">
                Spesifikasi &amp; Kelengkapan Produk
              </h2>
              <dl className="divide-y divide-[#231F20]/10 border-y border-[#231F20]/10 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#5E5658]">Nama Produk</dt>
                  <dd className="font-medium text-right text-[#231F20]">
                    {STORE_INFO.productName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#5E5658]">Ukuran</dt>
                  <dd className="font-mono font-medium tabular-nums text-right text-[#231F20]">
                    {STORE_INFO.dimensions}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#5E5658]">Varian 1</dt>
                  <dd className="font-medium text-right text-[#231F20]">
                    Kuromi Ungu — <span className="font-mono">SKU: KLK</span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#5E5658]">Varian 2</dt>
                  <dd className="font-medium text-right text-[#231F20]">
                    Doraemon Biru — <span className="font-mono">SKU: KLD</span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#5E5658]">Varian 3</dt>
                  <dd className="font-medium text-right text-[#231F20]">
                    Hello Kitty — <span className="font-mono">SKU: KLH1</span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="shrink-0 text-[#5E5658]">Isi Paket</dt>
                  <dd className="text-right font-medium text-[#231F20]">
                    1 pcs Kelambu Kotak Modern Jumbo (sesuai varian dipilih) + Kemasan Pelindung
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 6. HARGA & PEMESANAN */}
        <section id="promo" className="border-b border-[#231F20]/10 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#8E3A69]">
                  Harga &amp; Pemesanan
                </p>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#231F20] sm:text-3xl [text-wrap:balance]">
                  Pesan Sekarang, Bayar di Tempat Saat Paket Tiba
                </h2>
              </div>
            </div>

            {/* COD Price Card + Variant Picker */}
            <div className="mt-8 rounded-2xl border border-[#231F20]/10 bg-[#FAF8F5] p-6 sm:p-8">
              <div className="flex flex-col gap-4 border-b border-[#231F20]/10 pb-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-xs font-medium text-[#5E5658]">
                    Varian Dipilih · {activeVariant.stockNotice}
                  </div>
                  <div className="mt-1 text-lg font-semibold text-[#231F20]">
                    {activeVariant.fullName}{' '}
                    <span className="font-mono text-sm text-[#8E3A69]">
                      ({activeVariant.code})
                    </span>
                  </div>
                </div>

                {/* Variant Switcher */}
                <div className="flex flex-wrap items-center gap-2">
                  {VARIANTS.map((variant) => {
                    const active = variant.code === selectedVariantCode;
                    return (
                      <button
                        key={variant.code}
                        type="button"
                        onClick={() => setSelectedVariantCode(variant.code)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#231F20] text-white'
                            : 'border border-[#231F20]/15 bg-white text-[#231F20] hover:bg-[#F2EDE7]'
                        }`}
                      >
                        {variant.shortName} ({variant.code})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* COD Price Card */}
              <div className="mt-6 grid grid-cols-1 gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`rounded-xl border p-5 text-left transition-all duration-150 cursor-pointer ${
                    paymentMethod === 'COD'
                      ? 'border-[#8E3A69] bg-white ring-1 ring-[#8E3A69]'
                      : 'border-[#231F20]/10 bg-white hover:border-[#231F20]/25'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#231F20]">Harga COD</span>
                    <span className="font-mono text-[#5E5658]">
                      {paymentMethod === 'COD' ? 'Aktif' : 'Pilih COD'}
                    </span>
                  </div>
                  <div className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#231F20]">
                    {formatRupiah(PRICING.codPrice)}
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#8E3A69]">
                    ( belum termasuk ongkir )
                  </p>
                  <p className="mt-1 text-xs text-[#5E5658]">
                    Bayar di tempat saat paket sampai
                  </p>
                </button>
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-sm text-[#5E5658]">
                  Pilihan aktif:{' '}
                  <span className="font-semibold text-[#231F20]">
                    {activeVariant.shortName} ({activeVariant.sku})
                  </span>{' '}
                  ·{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#8E3A69]">
                    {formatRupiah(activePrice)} ({paymentMethod})
                  </span>{' '}
                  <span className="text-xs text-[#5E5658]">
                    ( belum termasuk ongkir )
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => openOrderForVariant(selectedVariantCode, paymentMethod)}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#8E3A69] px-7 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#742D55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3A69] cursor-pointer"
                >
                  <span>PESAN SEKARANG</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. SOCIAL PROOF */}
        <section className="border-b border-[#231F20]/10 bg-[#FAF8F5]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#8E3A69]">
                Pengalaman Pembeli
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#231F20] sm:text-3xl [text-wrap:balance]">
                Apa Kata Mereka yang Sudah Memasang di Kamar?
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="flex flex-col justify-between rounded-2xl border border-[#231F20]/10 bg-white p-6"
                >
                  <p className="text-sm leading-relaxed text-[#231F20]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-5 border-t border-[#231F20]/10 pt-4 text-xs text-[#5E5658]">
                    <span className="font-semibold text-[#231F20]">{item.author}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono">{item.variantLabel}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 8. TENTANG TOKO & JAMINAN LAYANAN + 10. GARANSI & URGENCY */}
        <section className="border-b border-[#231F20]/10 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#231F20]/10 bg-[#FAF8F5] p-6 sm:p-8 lg:col-span-6">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#8E3A69]">
                  <PackageCheck className="h-4 w-4" />
                  <span>Tentang Toko &amp; Jaminan Layanan</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#231F20]">
                  Belanja Lebih Tenang dengan Pengecekan Ketat Sebelum Kirim
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5E5658]">
                  Kami memastikan setiap pesanan Kelambu Kotak Modern Jumbo melewati tahap
                  pengecekan kondisi fisik, ukuran, serta kecocokan kode SKU (KLK, KLD, atau KLH1)
                  sebelum diserahkan ke pihak ekspedisi—agar paket yang tiba di rumah Anda siap
                  langsung dipasang.
                </p>
              </div>

              <div className="rounded-2xl border border-[#231F20]/10 bg-[#F2EDE7] p-6 sm:p-8 lg:col-span-6">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#8E3A69]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Jaminan Belanja Aman &amp; Ketersediaan Stok</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#231F20]">
                  {WARRANTY_ITEMS.map((warranty) => (
                    <li key={warranty} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#8E3A69]" />
                      <span>{warranty}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-[#231F20]/10 pt-4 text-xs leading-relaxed text-[#5E5658]">
                  <span className="font-semibold text-[#231F20]">Catatan Ketersediaan Stok:</span>{' '}
                  Karena motif karakter (Kuromi Ungu KLK, Doraemon Biru KLD, dan Hello Kitty KLH1)
                  termasuk varian favorit, stok tiap motif dapat berubah sewaktu-waktu. Amankan
                  varian pilihan Anda sebelum kehabisan!
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section id="faq" className="border-b border-[#231F20]/10 bg-[#FAF8F5]">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#8E3A69]">
                Pertanyaan Umum
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#231F20] sm:text-3xl">
                Hal yang Sering Ditanyakan Pembeli
              </h2>
            </div>

            <div className="mt-8 divide-y divide-[#231F20]/10 rounded-2xl border border-[#231F20]/10 bg-white">
              {FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question} className="px-5 py-4 sm:px-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 py-1 text-left cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[#231F20] sm:text-base">
                        {index + 1}. {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#5E5658] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#5E5658]">
                        <p>{faq.answer}</p>
                        {index === 3 && (
                          <a
                            href={buildWhatsAppStockCheckUrl(activeVariant)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#1F7A4C]/30 bg-[#F2F8F5] px-4 py-2 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#E4F2EB]"
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>Tanya Stok SKU {activeVariant.code} via WhatsApp</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 11. FINAL CTA & KONTAK SUPPORT */}
        <section className="bg-[#231F20] text-[#FAF8F5]">
          <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-20">
            <p className="text-xs font-medium tracking-wide text-[#E5B8D0]">
              {STORE_INFO.brandName} · Siap Kirim Hari Ini
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Wujudkan Kamar Rapi &amp; Tidur Bebas Nyamuk Mulai Malam Ini!
            </h2>

            {/* Variant quick selection before final CTA */}
            <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-2.5">
              {VARIANTS.map((variant, idx) => {
                const isSelected = variant.code === selectedVariantCode;
                return (
                  <button
                    key={variant.code}
                    type="button"
                    onClick={() => setSelectedVariantCode(variant.code)}
                    className={`rounded-lg px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#231F20]'
                        : 'border border-white/20 bg-white/5 text-white/90 hover:bg-white/10'
                    }`}
                  >
                    Varian {idx + 1}: {variant.shortName} ({variant.code})
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openOrderForVariant(selectedVariantCode, paymentMethod)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#8E3A69] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#A6487D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <span>SAYA MAU KELAMBU KOTAK JUMBO SEKARANG</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={buildWhatsAppStockCheckUrl(activeVariant)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Cek Stok ke Admin ({STORE_INFO.whatsappDisplay})</span>
              </a>
            </div>

            <div className="mt-10 border-t border-white/15 pt-8 text-xs text-white/75 flex flex-col items-center justify-between gap-3 sm:flex-row">
              <div>
                Toko: <span className="font-semibold text-white">{STORE_INFO.brandName}</span> ·
                WhatsApp Admin:{' '}
                <span className="font-mono text-white">{STORE_INFO.whatsappDisplay}</span>
              </div>
              <div>Jam Operasional: {STORE_INFO.operatingHours}</div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Quick-Order Bar (<= 15% mobile viewport height) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#231F20]/10 bg-white/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-xs text-[#5E5658]">
              {activeVariant.shortName} ({activeVariant.code}) · {paymentMethod}
            </div>
            <div className="font-mono text-base font-bold tabular-nums text-[#8E3A69]">
              {formatRupiah(activePrice)}{' '}
              <span className="font-sans text-[10px] font-normal text-[#5E5658]">
                ( belum termasuk ongkir )
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openOrderForVariant(selectedVariantCode, paymentMethod)}
            className="min-h-10 rounded-lg bg-[#8E3A69] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pesan Sekarang
          </button>
        </div>
      </div>

      {/* Floating WhatsApp Quick Chat Button */}
      <a
        href={buildWhatsAppQuickChatUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp Tokoserbaada"
        title="Chat WhatsApp"
        className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] md:bottom-6 md:right-6"
      >
        <MessageCircle className="h-7 w-7 fill-current" aria-hidden="true" />
      </a>

      {/* Interactive WhatsApp Order Drawer (Modal) */}
      <OrderDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        selectedVariantCode={selectedVariantCode}
        onSelectVariant={setSelectedVariantCode}
        paymentMethod={paymentMethod}
        onSelectPaymentMethod={setPaymentMethod}
      />
    </div>
  );
}
