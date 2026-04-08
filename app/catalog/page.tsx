"use client";

import { useState, useEffect } from "react";
import { CatalogLayout, Product } from "@/lib/types";
import { findCountry, findCat } from "@/lib/utils";
import { CatalogPage } from "@/components/CatalogPage";
import Link from "next/link";

export default function CatalogView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [layout, setLayout] = useState<CatalogLayout | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/products").then(r => r.json()),
      fetch("/api/layout").then(r => r.json())
    ]).then(([prods, lay]) => {
      setProducts(prods);
      setLayout(lay);
      setLoading(false);
    });
  }, []);

  if (loading || !layout) {
    return (
      <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F9FAFB" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: "#B91C1C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", margin: "0 auto 10px" }}>TTS</div>
          <div style={{ color: "#6B7280", fontSize: 13 }}>Loading...</div>
        </div>
      </div>
    );
  }

  let pageCounter = 1;

  const getProds = (cId: string, catId: string) => {
    let list = products.filter(p => p.country === cId && p.category === catId);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.nameCn || "").includes(q) ||
        (p.barcode || "").includes(q)
      );
    }
    return list;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="catalog-outer" style={{ minHeight: "100vh", background: "#E8E0D8" }}>
      {/* Cover */}
      <div className="catalog-cover" style={{
        background: "linear-gradient(140deg,#7F1D1D 0%,#991B1B 35%,#B91C1C 100%)",
        minHeight: window.innerWidth >= 640 ? 380 : 280,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: window.innerWidth >= 640 ? "50px 24px" : "30px 16px",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          right: 16,
          top: 40,
          bottom: 40,
          display: window.innerWidth >= 640 ? "flex" : "none",
          flexDirection: "column",
          gap: 6,
          opacity: 0.25
        }}>
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} style={{ color: "white", fontSize: 8, letterSpacing: 4 }}>✦ ✦ ✦ ✦ ✦</div>
          ))}
        </div>
        <div style={{
          width: window.innerWidth >= 640 ? 90 : 70,
          height: window.innerWidth >= 640 ? 90 : 70,
          borderRadius: "50%",
          border: "3px solid rgba(255,255,255,0.3)",
          background: "rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: window.innerWidth >= 640 ? 22 : 18,
          fontWeight: 900,
          color: "white",
          marginBottom: 20,
          fontFamily: "'Playfair Display',serif"
        }}>
          TTS
        </div>
        <h1 style={{
          fontSize: window.innerWidth >= 640 ? 38 : 28,
          fontWeight: 900,
          color: "white",
          margin: 0,
          letterSpacing: window.innerWidth >= 640 ? 5 : 3,
          fontFamily: "'Playfair Display',serif",
          textAlign: "center"
        }}>
          PRODUCT
        </h1>
        <p style={{
          fontSize: window.innerWidth >= 640 ? 20 : 14,
          color: "rgba(255,255,255,0.6)",
          margin: "4px 0 0",
          letterSpacing: window.innerWidth >= 640 ? 7 : 4,
          fontFamily: "'DM Sans',sans-serif"
        }}>
          CATALOGUE
        </p>

        {/* Search + Print — hidden when printing */}
        <div className="no-print" style={{
          marginTop: 28,
          maxWidth: 400,
          width: "100%",
          display: "flex",
          flexDirection: window.innerWidth >= 640 ? "row" : "column",
          gap: 10,
          alignItems: "center",
          padding: window.innerWidth >= 640 ? 0 : "0 16px"
        }}>
          <div style={{ flex: 1, position: "relative", width: "100%" }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              style={{
                width: "100%",
                padding: "12px 16px 12px 42px",
                borderRadius: 10,
                border: "none",
                outline: "none",
                fontSize: 13,
                background: "rgba(255,255,255,0.95)",
                boxSizing: "border-box",
                fontFamily: "'DM Sans',sans-serif",
                boxShadow: "0 6px 24px rgba(0,0,0,0.2)"
              }}
            />
            <span style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 16,
              opacity: 0.35
            }}>
              🔍
            </span>
          </div>
          <button onClick={handlePrint} style={{
            padding: "12px 20px",
            borderRadius: 10,
            border: "none",
            background: "white",
            color: "#B91C1C",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 700,
            fontFamily: "'DM Sans',sans-serif",
            boxShadow: "0 6px 24px rgba(0,0,0,0.2)",
            display: "flex",
            alignItems: "center",
            gap: 6,
            whiteSpace: "nowrap",
            width: window.innerWidth >= 640 ? "auto" : "100%",
            justifyContent: "center"
          }}>
            🖨️ Print / Save PDF
          </button>
        </div>
      </div>

      {/* Pages */}
      <div className="catalog-wrapper" style={{ maxWidth: 820, margin: "0 auto", padding: window.innerWidth >= 640 ? "40px 16px 60px" : "20px 12px 40px" }}>
        {(layout.children || []).map(section => {
          const country = findCountry(section.props?.countryId);
          if (!country) return null;
          const groups = section.children || [];
          const any = groups.some(g => getProds(country.id, g.props?.categoryId).length > 0);
          if (search && !any) return null;

          return groups.map(cg => {
            const cat = findCat(cg.props?.categoryId);
            if (!cat) return null;
            const prods = getProds(country.id, cat.id);
            if (!prods.length) return null;
            const cols = cg.props?.columns || 3;
            const pn = pageCounter++;
            return <CatalogPage key={cg.id} country={country} category={cat} products={prods} columns={cols} pageNum={pn} />;
          });
        })}
      </div>

      {/* Footer — hidden when printing */}
      <div className="no-print" style={{
        background: "#1F2937",
        padding: "32px 24px",
        textAlign: "center",
        fontFamily: "'DM Sans',sans-serif"
      }}>
        <div style={{ fontWeight: 700, color: "white", fontSize: 15, marginBottom: 4 }}>PT. TTS MITRA ABADI</div>
        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 11 }}>Jl. Pintu Besar Selatan No. 80 L, Pinangsia - Jakarta 11110</div>
        <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, marginTop: 3 }}>+62 857 8028 2169 · www.ttsmitraabadi.com</div>
      </div>

      {/* Back to Admin button */}
      <Link href="/admin" className="no-print" style={{
        position: "fixed",
        bottom: 20,
        right: window.innerWidth >= 640 ? 20 : 12,
        left: window.innerWidth >= 640 ? "auto" : 12,
        zIndex: 1000,
        padding: "11px 18px",
        borderRadius: 10,
        border: "none",
        background: "#1F2937",
        color: "white",
        cursor: "pointer",
        fontSize: 12,
        fontWeight: 700,
        boxShadow: "0 6px 24px rgba(0,0,0,0.3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        fontFamily: "'DM Sans',sans-serif",
        textDecoration: "none"
      }}>
        ← Back to Admin
      </Link>
    </div>
  );
}
