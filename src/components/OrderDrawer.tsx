import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  AddressExtraFields,
  PRICING,
  PaymentMethod,
  ProductVariant,
  STORE_INFO,
  VARIANTS,
  VariantCode,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatRupiah,
} from '../data/productData';

interface OrderDrawerProps {
  isOpen?: boolean;
  onClose?: () => void;
  selectedVariantCode: VariantCode;
  onSelectVariant: (code: VariantCode) => void;
  paymentMethod: PaymentMethod;
  onSelectPaymentMethod: (method: PaymentMethod) => void;
  inline?: boolean;
}

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  kel?: string;
  kec?: string;
  kab?: string;
  prov?: string;
  pos?: string;
}

const EXTRA_ADDRESS_FIELDS: Array<{
  key: keyof AddressExtraFields;
  label: string;
  placeholder: string;
}> = [
  { key: 'kel', label: 'Kelurahan / Desa', placeholder: 'Contoh: Sungai Jawi' },
  { key: 'kec', label: 'Kecamatan', placeholder: 'Contoh: Pontianak Kota' },
  { key: 'kab', label: 'Kota / Kabupaten', placeholder: 'Contoh: Kota Pontianak' },
  { key: 'prov', label: 'Provinsi', placeholder: 'Contoh: Kalimantan Barat' },
  { key: 'pos', label: 'Kode Pos', placeholder: '5 angka, contoh: 78111' },
];

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen = false,
  onClose,
  selectedVariantCode,
  onSelectVariant,
  paymentMethod,
  inline = false,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [extraAddress, setExtraAddress] = useState<AddressExtraFields>({
    kel: '',
    kec: '',
    kab: '',
    prov: '',
    pos: '',
  });
  const [orderNote, setOrderNote] = useState('');
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedVariant: ProductVariant =
    VARIANTS.find((v) => v.code === selectedVariantCode) || VARIANTS[0];

  const unitPrice = PRICING.codPrice;
  const totalAmount = unitPrice * quantity;
  const formId = inline ? 'whatsapp-order-form-inline' : 'whatsapp-order-form-drawer';
  const idPrefix = inline ? 'inline-buyer' : 'drawer-buyer';

  useEffect(() => {
    if (!isOpen || inline || !onClose) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, inline, onClose]);

  if (!isOpen && !inline) {
    return null;
  }

  const validateForm = (): boolean => {
    const errors: FormErrors = {};
    if (customerName.trim().length < 2) {
      errors.name = 'Mohon isi nama lengkap penerima.';
    }
    const normalizedPhone = customerPhone.replace(/[\s-]/g, '');
    if (!/^(08|628|\+628)[0-9]{7,12}$/.test(normalizedPhone)) {
      errors.phone = 'Masukkan nomor WhatsApp aktif (contoh: 0812xxxxxxxx).';
    }
    if (customerAddress.trim().length < 10) {
      errors.address = 'Mohon tulis alamat lengkap (jalan, RT/RW, no. rumah).';
    }
    if (extraAddress.kel.trim().length < 2) {
      errors.kel = 'Isi kelurahan/desa.';
    }
    if (extraAddress.kec.trim().length < 2) {
      errors.kec = 'Isi kecamatan.';
    }
    if (extraAddress.kab.trim().length < 2) {
      errors.kab = 'Isi kota/kabupaten.';
    }
    if (extraAddress.prov.trim().length < 2) {
      errors.prov = 'Isi provinsi.';
    }
    if (!/^[0-9]{5}$/.test(extraAddress.pos.trim())) {
      errors.pos = 'Kode pos 5 angka (contoh: 78111).';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleConfirmOrder = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;

    const message = buildWhatsAppOrderMessage({
      variant: selectedVariant,
      paymentMethod,
      quantity,
      customerName,
      customerPhone,
      customerAddress,
      extra: extraAddress,
      orderNote,
    });
    setSubmittedMessage(message);
  };

  const handleCopyOrder = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetSubmission = () => {
    setSubmittedMessage(null);
    setCopied(false);
  };

  return (
    <div
      className={
        inline
          ? ''
          : 'fixed inset-0 z-50 flex justify-end bg-[#231F20]/50 backdrop-blur-[2px]'
      }
      role={inline ? undefined : 'dialog'}
      aria-modal={inline ? undefined : 'true'}
      aria-labelledby={inline ? undefined : 'order-drawer-title'}
      onClick={inline ? undefined : onClose}
    >
      <div
        className={
          inline
            ? 'flex w-full flex-col overflow-hidden rounded-2xl border border-[#231F20]/10 bg-[#FAF8F5] text-[#231F20]'
            : 'flex h-full w-full max-w-lg flex-col bg-[#FAF8F5] text-[#231F20] shadow-2xl'
        }
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header (modal only) */}
        {!inline && (
          <div className="flex items-center justify-between gap-4 border-b border-[#231F20]/10 bg-white px-5 py-4 sm:px-6">
            <div>
              <p className="text-xs font-medium text-[#5E5658]">
                {STORE_INFO.brandName} · Formulir Pesanan Resmi
              </p>
              <h2
                id="order-drawer-title"
                className="font-display text-lg font-semibold text-[#231F20]"
              >
                Pesan Kelambu Kotak Modern Jumbo
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panel pemesanan"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#231F20]/10 text-[#231F20] transition-colors hover:bg-[#F2EDE7] focus-visible:outline-2 focus-visible:outline-[#8E3A69] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Form / Summary Content */}
        <div className={inline ? 'px-5 py-5' : 'flex-1 overflow-y-auto px-5 py-5 sm:px-6'}>
          {submittedMessage ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#2D6A4F]/25 bg-[#F2F8F5] p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2D6A4F] text-white">
                    <Check className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-[#1B4332]">
                      Format Pesanan Siap Dikirim ke Admin
                    </h3>
                    <p className="text-sm text-[#2D6A4F]">
                      Klik tombol hijau di bawah untuk langsung membuka chat WhatsApp Admin{' '}
                      <span className="font-mono font-medium">
                        {STORE_INFO.whatsappDisplay}
                      </span>{' '}
                      dengan detail SKU{' '}
                      <span className="font-mono font-semibold">{selectedVariant.sku}</span>{' '}
                      terisi otomatis.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#231F20]/10 bg-white p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5E5658]">
                    Ringkasan Pesanan Anda
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#231F20]/15 px-2.5 py-1 text-xs font-medium text-[#231F20] transition-colors hover:bg-[#F2EDE7] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2D6A4F]" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Format</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap rounded-lg bg-[#FAF8F5] p-3 font-sans text-xs leading-relaxed text-[#231F20]">
                  {submittedMessage}
                </pre>
              </div>

              <div className="space-y-3">
                <a
                  href={buildWhatsAppOrderUrl(submittedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1F7A4C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#17603B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F7A4C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Kirim Pesanan via WhatsApp Admin</span>
                </a>

                <button
                  type="button"
                  onClick={handleResetSubmission}
                  className="flex min-h-10 w-full items-center justify-center rounded-lg border border-[#231F20]/15 bg-white px-4 py-2 text-sm font-medium text-[#231F20] transition-colors hover:bg-[#F2EDE7] cursor-pointer"
                >
                  Ubah Varian atau Alamat
                </button>
              </div>
            </div>
          ) : (
            <form id={formId} onSubmit={handleConfirmOrder} className="space-y-6">
              {/* Step 1: Variant Selection (shown inside modal drawer; inline form shares Hero switcher) */}
              {!inline && (
                <div className="space-y-2.5">
                  <label className="block text-sm font-semibold text-[#231F20]">
                    1. Pilih Varian Motif &amp; Kode SKU
                  </label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {VARIANTS.map((variant) => {
                      const isSelected = variant.code === selectedVariantCode;
                      return (
                        <button
                          key={variant.code}
                          type="button"
                          onClick={() => onSelectVariant(variant.code)}
                          className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? 'border-[#8E3A69] bg-white ring-1 ring-[#8E3A69]'
                              : 'border-[#231F20]/10 bg-white hover:border-[#231F20]/25'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="h-5 w-5 shrink-0 rounded-full border border-black/10"
                              style={{ backgroundColor: variant.swatchHex }}
                              aria-hidden="true"
                            />
                            <div>
                              <div className="text-sm font-semibold text-[#231F20]">
                                {variant.shortName}
                              </div>
                              <div className="text-xs text-[#5E5658]">
                                SKU: <span className="font-mono">{variant.sku}</span> ·{' '}
                                <span className="font-mono tabular-nums">
                                  {variant.weightLabel}
                                </span>{' '}
                                · 200×200 cm
                              </div>
                            </div>
                          </div>
                          <span
                            className={`text-xs font-semibold whitespace-nowrap ${
                              isSelected ? 'text-[#8E3A69]' : 'text-[#5E5658]'
                            }`}
                          >
                            {isSelected ? 'Dipilih' : 'Pilih'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center justify-between rounded-xl border border-[#231F20]/10 bg-white px-4 py-3">
                <div>
                  <div className="text-sm font-semibold text-[#231F20]">
                    Jumlah Pesanan
                  </div>
                  <div className="text-xs text-[#5E5658]">
                    Estimasi berat:{' '}
                    <span className="font-mono tabular-nums">
                      {selectedVariant.weightGrams * quantity} gr
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Kurangi jumlah"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#231F20]/15 text-[#231F20] hover:bg-[#F2EDE7] cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Tambah jumlah"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#231F20]/15 text-[#231F20] hover:bg-[#F2EDE7] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Customer Shipping Details */}
              <div className="space-y-3.5">
                <div className="space-y-0.5">
                  <h3 className="text-base font-bold tracking-tight text-[#231F20]">
                    Lengkapi Data Anda
                  </h3>
                  <label className="block text-sm font-semibold text-[#5E5658]">
                    {inline ? 'Data Pengiriman Penerima' : '2. Data Pengiriman Penerima'}
                  </label>
                </div>

                <div>
                  <label
                    htmlFor={`${idPrefix}-name`}
                    className="mb-1 block text-xs font-medium text-[#5E5658]"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id={`${idPrefix}-name`}
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (formErrors.name) setFormErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Contoh: Ibu Rina / Bapak Tantra"
                    className="w-full rounded-lg border border-[#231F20]/15 bg-white px-3.5 py-2.5 text-sm text-[#231F20] placeholder:text-[#5E5658]/60 focus:border-[#8E3A69] focus:outline-none"
                  />
                  {formErrors.name && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${idPrefix}-phone`}
                    className="mb-1 block text-xs font-medium text-[#5E5658]"
                  >
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    id={`${idPrefix}-phone`}
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      if (formErrors.phone) setFormErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="Contoh: 081234567890"
                    className="w-full rounded-lg border border-[#231F20]/15 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#231F20] placeholder:font-sans placeholder:text-[#5E5658]/60 focus:border-[#8E3A69] focus:outline-none"
                  />
                  {formErrors.phone && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{formErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${idPrefix}-address`}
                    className="mb-1 block text-xs font-medium text-[#5E5658]"
                  >
                    Alamat Lengkap (Jalan, RT/RW, No. Rumah)
                  </label>
                  <textarea
                    id={`${idPrefix}-address`}
                    rows={3}
                    value={customerAddress}
                    onChange={(e) => {
                      setCustomerAddress(e.target.value);
                      if (formErrors.address)
                        setFormErrors((p) => ({ ...p, address: undefined }));
                    }}
                    placeholder="Tulis alamat lengkap agar kurir mudah menemukan lokasi Anda"
                    className="w-full rounded-lg border border-[#231F20]/15 bg-white px-3.5 py-2.5 text-sm text-[#231F20] placeholder:text-[#5E5658]/60 focus:border-[#8E3A69] focus:outline-none"
                  />
                  {formErrors.address && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{formErrors.address}</p>
                  )}
                </div>

                {EXTRA_ADDRESS_FIELDS.map(({ key, label, placeholder }) => (
                  <div key={key}>
                    <label
                      htmlFor={`${idPrefix}-${key}`}
                      className="mb-1 block text-xs font-medium text-[#5E5658]"
                    >
                      {label}
                    </label>
                    <input
                      id={`${idPrefix}-${key}`}
                      type="text"
                      inputMode={key === 'pos' ? 'numeric' : 'text'}
                      maxLength={key === 'pos' ? 5 : 60}
                      value={extraAddress[key]}
                      onChange={(e) => {
                        const val = e.target.value;
                        setExtraAddress((prev) => ({ ...prev, [key]: val }));
                        if (formErrors[key]) {
                          setFormErrors((prev) => ({ ...prev, [key]: undefined }));
                        }
                      }}
                      placeholder={placeholder}
                      className="w-full rounded-lg border border-[#231F20]/15 bg-white px-3.5 py-2.5 text-sm text-[#231F20] placeholder:text-[#5E5658]/60 focus:border-[#8E3A69] focus:outline-none"
                    />
                    {formErrors[key] && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{formErrors[key]}</p>
                    )}
                  </div>
                ))}

                <div>
                  <label
                    htmlFor={`${idPrefix}-note`}
                    className="mb-1 block text-xs font-medium text-[#5E5658]"
                  >
                    Catatan Pesanan (Opsional)
                  </label>
                  <input
                    id={`${idPrefix}-note`}
                    type="text"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder={`Contoh: Pastikan kirim SKU ${selectedVariant.code}`}
                    className="w-full rounded-lg border border-[#231F20]/15 bg-white px-3.5 py-2.5 text-sm text-[#231F20] placeholder:text-[#5E5658]/60 focus:border-[#8E3A69] focus:outline-none"
                  />
                </div>
              </div>

              {/* COD Price Breakdown */}
              <div className="rounded-xl border border-[#231F20]/10 bg-[#F2EDE7] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-[#5E5658]">Total Pesanan (COD)</span>
                  <div className="text-right">
                    <span className="font-mono text-lg font-bold tabular-nums text-[#231F20]">
                      {formatRupiah(totalAmount)}
                    </span>
                    <div className="text-[11px] text-[#5E5658]">
                      ( belum termasuk ongkir )
                    </div>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Submit Footer */}
        {!submittedMessage && (
          <div className="border-t border-[#231F20]/10 bg-white px-5 py-4 sm:px-6 space-y-2.5">
            <button
              type="submit"
              form={formId}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#8E3A69] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#742D55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3A69] cursor-pointer"
            >
              <span>Buat Format Order &amp; Lanjut ke WhatsApp</span>
            </button>
            <div className="flex items-center justify-center gap-2 text-xs text-[#5E5658]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#8E3A69]" />
              <span>
                Garansi kirim sesuai SKU ({selectedVariant.code}) &amp; cek fisik sebelum kirim
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
