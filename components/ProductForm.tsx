"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { CATEGORIES, COUNTRIES, BRANDS } from "@/lib/data";
import { uid } from "@/lib/utils";

interface ProductFormProps {
  product: Product | null;
  onSave: (product: Product) => void;
  onCancel: () => void;
}

export default function ProductForm({ product, onSave, onCancel }: ProductFormProps) {
  const [f, setF] = useState<Product>(
    product || {
      id: uid(),
      name: "",
      nameCn: "",
      barcode: "",
      brand: "tts",
      country: "china",
      category: "fruit-veg",
      packing: "",
      cartonSize: "",
      productSize: "",
      imageUrl: ""
    }
  );

  const s = (k: keyof Product, v: string) => setF(p => ({ ...p, [k]: v }));

  const I: React.CSSProperties = {
    width: "100%",
    padding: "9px 11px",
    borderRadius: 6,
    border: "1px solid #D1D5DB",
    fontSize: 13,
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "'DM Sans',sans-serif"
  };

  const L: React.CSSProperties = {
    fontSize: 10,
    fontWeight: 700,
    color: "#6B7280",
    marginBottom: 3,
    display: "block",
    textTransform: "uppercase",
    letterSpacing: 0.5
  };

  return (
    <div style={{
      background: "white",
      borderRadius: 12,
      padding: window.innerWidth >= 640 ? 24 : 16,
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)"
    }}>
      <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700 }}>
        {product ? "Edit Product" : "Add New Product"}
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: window.innerWidth >= 640 ? "1fr 1fr" : "1fr", gap: 14 }}>
        <div>
          <label style={L}>Name (EN)</label>
          <input style={I} value={f.name} onChange={e => s("name", e.target.value)} />
        </div>
        <div>
          <label style={L}>Name (中文)</label>
          <input style={I} value={f.nameCn || ""} onChange={e => s("nameCn", e.target.value)} />
        </div>
        <div>
          <label style={L}>Barcode</label>
          <input style={I} value={f.barcode} onChange={e => s("barcode", e.target.value)} />
        </div>
        <div>
          <label style={L}>Country</label>
          <select
            style={I}
            value={f.country}
            onChange={e => {
              s("country", e.target.value);
              s("brand", BRANDS.find(b => b.country === e.target.value)?.id || "");
            }}
          >
            {COUNTRIES.map(c => (
              <option key={c.id} value={c.id}>{c.flag} {c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={L}>Brand</label>
          <select style={I} value={f.brand} onChange={e => s("brand", e.target.value)}>
            {BRANDS.filter(b => b.country === f.country).map(b => (
              <option key={b.id} value={b.id}>{b.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={L}>Category</label>
          <select style={I} value={f.category} onChange={e => s("category", e.target.value)}>
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={L}>Packing</label>
          <input
            style={I}
            value={f.packing}
            onChange={e => s("packing", e.target.value)}
            placeholder="12 pcs x 567 gr"
          />
        </div>
        <div>
          <label style={L}>Carton Size</label>
          <input
            style={I}
            value={f.cartonSize || ""}
            onChange={e => s("cartonSize", e.target.value)}
            placeholder="32.5 x 26 x 12 cm"
          />
        </div>
        <div>
          <label style={L}>Product Size</label>
          <input
            style={I}
            value={f.productSize || ""}
            onChange={e => s("productSize", e.target.value)}
            placeholder="8 x 8 x 11 cm"
          />
        </div>
        <div style={{ gridColumn: window.innerWidth >= 640 ? "span 2" : "span 1" }}>
          <label style={L}>Image URL (Optional)</label>
          <input
            style={I}
            value={f.imageUrl || ""}
            onChange={e => s("imageUrl", e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 16, justifyContent: "flex-end" }}>
        <button
          onClick={onCancel}
          style={{
            padding: "9px 18px",
            borderRadius: 8,
            border: "1px solid #D1D5DB",
            background: "white",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 600
          }}
        >
          Cancel
        </button>
        <button
          onClick={() => onSave(f)}
          style={{
            padding: "9px 22px",
            borderRadius: 8,
            border: "none",
            background: "#B91C1C",
            color: "white",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 700
          }}
        >
          Save
        </button>
      </div>
    </div>
  );
}
