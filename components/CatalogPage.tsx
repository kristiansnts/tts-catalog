"use client";

import { Country, Category, Product } from "@/lib/types";
import { findBrand } from "@/lib/utils";
import { PDFProductCard } from "./PDFProductCard";

interface CatalogPageProps {
  country: Country;
  category: Category;
  products: Product[];
  columns: number;
  pageNum: number;
}

export function CatalogPage({ country, category, products, columns, pageNum }: CatalogPageProps) {
  if (!products.length) return null;
  const brand = findBrand(products[0]?.brand);
  
  // Responsive columns for screen only (print always uses desktop layout)
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const isTablet = typeof window !== 'undefined' && window.innerWidth >= 640 && window.innerWidth < 1024;
  const responsiveColumns = isMobile ? 1 : isTablet ? 2 : columns;
  
  // For print, always use configured columns
  const printColumns = columns;

  return (
    <div className="print-page" style={{
      background: "white",
      borderRadius: 4,
      boxShadow: "0 1px 8px rgba(0,0,0,0.07),0 0 1px rgba(0,0,0,0.1)",
      marginBottom: 40,
      overflow: "hidden",
      minHeight: 700,
      display: "flex",
      flexDirection: "column",
      position: "relative"
    }}>
      {/* Country bar */}
      <div style={{
        background: country.color,
        padding: "8px 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22 }}>{country.flag}</span>
          <span style={{
            fontSize: 12,
            fontWeight: 800,
            color: "white",
            letterSpacing: 2,
            fontFamily: "'DM Sans',sans-serif"
          }}>
            {country.label}
          </span>
        </div>
        <div style={{
          width: 42,
          height: 42,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.12)",
          border: "2px solid rgba(255,255,255,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 10,
          fontWeight: 900,
          color: "white",
          fontFamily: "'Playfair Display',serif"
        }}>
          TTS
        </div>
      </div>

      {/* Brand name */}
      {brand && (
        <div style={{ textAlign: "center", padding: "12px 0 0", opacity: 0.35 }}>
          <span style={{
            fontSize: 10,
            fontWeight: 700,
            color: "#555",
            letterSpacing: 1,
            fontFamily: "'DM Sans',sans-serif"
          }}>
            {brand.label.toUpperCase()}
          </span>
        </div>
      )}

      {/* Category badge */}
      <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 20px" }}>
        <div style={{
          background: country.color,
          color: "white",
          padding: "6px 24px",
          borderRadius: 16,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 1.5,
          fontFamily: "'DM Sans',sans-serif"
        }}>
          {category.label}
        </div>
      </div>

      {/* Product grid */}
      <div 
        className="catalog-grid"
        data-print-columns={printColumns}
        style={{
          flex: 1,
          padding: isMobile ? "0 12px 12px" : "0 24px 24px",
          display: "grid",
          gridTemplateColumns: `repeat(${responsiveColumns},1fr)`,
          gap: isMobile ? "16px 12px" : "28px 16px",
          alignContent: "start"
        }}
      >
        {products.map(p => <PDFProductCard key={p.id} product={p} />)}
      </div>

      {/* Footer */}
      <div style={{ position: "relative" }}>
        <div style={{
          background: country.color,
          height: 26,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <span style={{
            background: "white",
            borderRadius: 8,
            padding: "1px 12px",
            fontSize: 10,
            fontWeight: 700,
            color: country.color
          }}>
            {pageNum}
          </span>
        </div>
        <div style={{
          position: "absolute",
          bottom: 26,
          right: 0,
          width: 52,
          height: 52,
          background: `linear-gradient(135deg,${country.color},${country.color}CC)`,
          borderRadius: "50% 0 0 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 6,
          paddingLeft: 6
        }}>
          <span style={{
            fontSize: 8,
            fontWeight: 900,
            color: "white",
            fontFamily: "'Playfair Display',serif"
          }}>
            TTS
          </span>
        </div>
      </div>
    </div>
  );
}
