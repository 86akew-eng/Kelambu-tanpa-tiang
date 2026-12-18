import React, { useState } from 'react';
import { ProductVariant } from '../data/productData';

interface CanopyPreviewCardProps {
  variant: ProductVariant;
  compact?: boolean;
}

export const CanopyPreviewCard: React.FC<CanopyPreviewCardProps> = ({
  variant,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#231F20]/10 ${
        compact ? 'aspect-[4/3]' : 'aspect-[4/3]'
      }`}
      style={{ backgroundColor: variant.swatchSoftHex }}
    >
      {!imgError ? (
        <img
          src={variant.imagePath}
          alt={`Visualisasi Kelambu Kotak Modern Jumbo ${variant.shortName} (${variant.sku}) terpasang di kamar tidur`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-200 hover:scale-[1.02]"
        />
      ) : (
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label={`Ilustrasi model kotak kelambu ${variant.shortName} ukuran 200 x 200 cm`}
        >
          <defs>
            <linearGradient id={`wall-${variant.code}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FAF8F5" />
              <stop offset="100%" stopColor={variant.swatchSoftHex} />
            </linearGradient>
          </defs>
          <rect width="400" height="232" fill={`url(#wall-${variant.code})`} />
          <rect y="232" width="400" height="68" fill="#EFEAE3" />
          <rect x="96" y="168" width="208" height="72" rx="4" fill="#D9CBBF" />
          <rect x="104" y="176" width="192" height="52" rx="3" fill="#FFFFFF" />
          <rect x="104" y="196" width="192" height="32" rx="3" fill={variant.bedSpreadHex} />
          <rect x="72" y="56" width="256" height="18" fill={variant.canopyTopHex} fillOpacity="0.88" />
          <path
            d="M72 74 L132 74 L94 176 L96 254 L72 254 Z"
            fill={variant.canopyMeshHex}
            fillOpacity="0.55"
          />
          <path
            d="M328 74 L268 74 L306 176 L304 254 L328 254 Z"
            fill={variant.canopyMeshHex}
            fillOpacity="0.55"
          />
        </svg>
      )}

      {/* Small Unlabelled Packaging Thumbnail */}
      <div className="pointer-events-none absolute right-2.5 top-2.5 w-14 overflow-hidden rounded-lg border-2 border-white bg-white shadow-sm">
        <div className="aspect-square w-full overflow-hidden bg-[#F2EDE7]">
          <img
            src={variant.packagingImagePath}
            alt={`Kemasan lipat ${variant.shortName}`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Measured scrim bottom caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#231F20]/75 via-[#231F20]/25 to-transparent px-3.5 py-2.5 flex items-center justify-between text-[11px] font-medium text-white">
        <span className="font-mono">{variant.sku}</span>
        <span className="font-mono tabular-nums">200 × 200 × 180 cm</span>
      </div>
    </div>
  );
};
