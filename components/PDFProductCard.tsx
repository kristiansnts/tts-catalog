"use client";

import { Product } from "@/lib/types";

const PALETTE = [
  "#8B2500", "#1B5E20", "#0D47A1", "#4A148C", "#BF360C",
  "#006064", "#311B92", "#880E4F", "#33691E", "#E65100"
];

export function PDFProductCard({ product }: { product: Product }) {
  const hash = product.name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const accent = PALETTE[hash % PALETTE.length];
  const initials = product.name
    .replace(/\n/g, " ")
    .split(" ")
    .filter(w => w.length > 1)
    .slice(0, 2)
    .map(w => w[0])
    .join("")
    .toUpperCase();

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

  return (
    <div className="product-card" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <div className="product-card-image" style={{
        width: isMobile ? "100%" : 130,
        maxWidth: isMobile ? 200 : 130,
        height: 145,
        borderRadius: 8,
        marginBottom: 12,
        background: product.imageUrl 
          ? `url(${product.imageUrl}) center/cover, linear-gradient(155deg, ${accent}12, ${accent}25)`
          : `linear-gradient(155deg, ${accent}12, ${accent}25)`,
        border: `1.5px solid ${accent}18`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: accent,
          opacity: 0.5
        }} />
        {!product.imageUrl && (
          <div style={{
            width: 58,
            height: 58,
            borderRadius: "50%",
            border: `2px solid ${accent}30`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 17,
            fontWeight: 800,
            color: accent,
            opacity: 0.45,
            fontFamily: "'Noto Sans SC','DM Sans',sans-serif"
          }}>
            {initials}
          </div>
        )}
      </div>
      <div style={{
        fontSize: 11.5,
        fontWeight: 700,
        color: "#1a1a1a",
        lineHeight: 1.3,
        fontFamily: "'DM Sans',sans-serif",
        marginBottom: 1,
        whiteSpace: "pre-line",
        minHeight: 28
      }}>
        {product.name}
      </div>
      {product.nameCn && (
        <div style={{
          fontSize: 11,
          color: "#555",
          fontFamily: "'Noto Sans SC',sans-serif",
          marginBottom: 4
        }}>
          ({product.nameCn})
        </div>
      )}
      <div style={{
        fontSize: 10,
        color: "#333",
        fontFamily: "'Courier New',monospace",
        marginBottom: 6
      }}>
        ({product.barcode})
      </div>
      <div style={{
        width: 44,
        height: 1.5,
        background: "#B91C1C",
        borderRadius: 1,
        marginBottom: 7
      }} />
      <div style={{
        fontSize: 10.5,
        color: "#222",
        lineHeight: 1.5,
        fontFamily: "'DM Sans',sans-serif"
      }}>
        {product.packing}
      </div>
      {product.cartonSize && (
        <div style={{
          fontSize: 9.5,
          color: "#666",
          fontFamily: "'DM Sans',sans-serif"
        }}>
          Carton : {product.cartonSize}
        </div>
      )}
      {product.productSize && (
        <div style={{
          fontSize: 9.5,
          color: "#666",
          fontFamily: "'DM Sans',sans-serif"
        }}>
          Product : {product.productSize}
        </div>
      )}
    </div>
  );
}
