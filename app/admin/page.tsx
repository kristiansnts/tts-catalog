"use client";

import { useState, useEffect } from "react";
import { Product, CatalogLayout } from "@/lib/types";
import { CATEGORIES, COUNTRIES, BRANDS } from "@/lib/data";
import { findBrand, findCountry, findCat, uid } from "@/lib/utils";
import { saveProducts, loadProducts, saveLayout, loadLayout } from "@/lib/storage";
import Link from "next/link";
import ProductForm from "@/components/ProductForm";
import LayoutEditor from "@/components/LayoutEditor";

export default function AdminPanel() {
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [layout, setLayout] = useState<CatalogLayout | null>(null);
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [search, setSearch] = useState("");
  const [fC, setFC] = useState("all");
  const [fCat, setFCat] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to load from localStorage first
    const cachedProducts = loadProducts();
    const cachedLayout = loadLayout();
    
    if (cachedProducts && cachedLayout) {
      setProducts(cachedProducts);
      setLayout(cachedLayout);
      setLoading(false);
    } else {
      // Fallback to API if no cached data
      Promise.all([
        fetch("/api/products").then(r => r.json()),
        fetch("/api/layout").then(r => r.json())
      ]).then(([prods, lay]) => {
        setProducts(prods);
        setLayout(lay);
        // Save to localStorage for future use
        saveProducts(prods);
        saveLayout(lay);
        setLoading(false);
      });
    }
  }, []);

  useEffect(() => {
    if (!loading && products.length > 0) {
      // Save to localStorage
      saveProducts(products);
      // Also save to API
      fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(products)
      });
    }
  }, [products, loading]);

  useEffect(() => {
    if (!loading && layout) {
      // Save to localStorage
      saveLayout(layout);
      // Also save to API
      fetch("/api/layout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(layout)
      });
    }
  }, [layout, loading]);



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

  const filtered = products.filter(p => {
    if (fC !== "all" && p.country !== fC) return false;
    if (fCat !== "all" && p.category !== fCat) return false;
    if (search) {
      const q = search.toLowerCase();
      return p.name.toLowerCase().includes(q) || (p.nameCn || "").includes(q) || (p.barcode || "").includes(q);
    }
    return true;
  });

  const handleSave = (prod: Product) => {
    setProducts(prev => {
      const i = prev.findIndex(p => p.id === prod.id);
      if (i >= 0) {
        const n = [...prev];
        n[i] = prod;
        return n;
      }
      return [...prev, prod];
    });
    setEditing(null);
  };

  const TB = (id: string, label: string, icon: string) => (
    <button
      key={id}
      onClick={() => setTab(id)}
      style={{
        padding: "9px 18px",
        borderRadius: 8,
        border: "none",
        background: tab === id ? "#B91C1C" : "transparent",
        color: tab === id ? "white" : "#6B7280",
        cursor: "pointer",
        fontSize: 13,
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: 5,
        fontFamily: "'DM Sans',sans-serif"
      }}
    >
      <span>{icon}</span>{label}
    </button>
  );

  return (
    <div className="no-print" style={{ minHeight: "100vh", background: "#F9FAFB", fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{
        background: "white",
        borderBottom: "1px solid #E5E7EB",
        padding: "10px 12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
        flexWrap: "wrap",
        gap: 8
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: "#B91C1C",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 900,
            color: "white"
          }}>
            TTS
          </div>
          <div style={{ display: window.innerWidth < 640 ? "none" : "block" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>Catalog Admin</div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>SDUI Editor · {products.length} products</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          {TB("products", "Products", "📦")}
          {TB("layout", "Layout", "🏗️")}
          {TB("settings", "Settings", "⚙️")}
          <div style={{ width: 1, height: 24, background: "#E5E7EB", margin: "0 4px", display: window.innerWidth < 640 ? "none" : "block" }} />
          <Link href="/catalog" style={{
            padding: "9px 12px",
            borderRadius: 8,
            border: "2px solid #B91C1C",
            background: "white",
            color: "#B91C1C",
            cursor: "pointer",
            fontSize: window.innerWidth < 640 ? 11 : 13,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: 5,
            textDecoration: "none",
            whiteSpace: "nowrap"
          }}>
            👁️ {window.innerWidth < 640 ? "Preview" : "Preview & Print"}
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "12px" }}>
        {tab === "products" && (
          editing ? (
            <ProductForm
              product={editing === "new" ? null : editing}
              onSave={handleSave}
              onCancel={() => setEditing(null)}
            />
          ) : (
            <>
              <div style={{ display: "flex", gap: 8, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search..."
                  style={{
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: "1px solid #D1D5DB",
                    fontSize: 13,
                    outline: "none",
                    flex: "1 1 150px",
                    minWidth: 150
                  }}
                />
                <select
                  value={fC}
                  onChange={e => setFC(e.target.value)}
                  style={{
                    padding: "9px 10px",
                    borderRadius: 8,
                    border: "1px solid #D1D5DB",
                    fontSize: 12,
                    outline: "none",
                    flex: "1 1 120px"
                  }}
                >
                  <option value="all">All Countries</option>
                  {COUNTRIES.map(c => (
                    <option key={c.id} value={c.id}>{c.flag} {c.label}</option>
                  ))}
                </select>
                <select
                  value={fCat}
                  onChange={e => setFCat(e.target.value)}
                  style={{
                    padding: "9px 10px",
                    borderRadius: 8,
                    border: "1px solid #D1D5DB",
                    fontSize: 12,
                    outline: "none",
                    flex: "1 1 120px"
                  }}
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES.map(c => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
                <span style={{ fontSize: 12, color: "#6B7280", fontWeight: 600, padding: "0 8px" }}>{filtered.length} items</span>
                <button
                  onClick={() => setEditing("new")}
                  style={{
                    padding: "9px 18px",
                    borderRadius: 8,
                    border: "none",
                    background: "#B91C1C",
                    color: "white",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 700,
                    whiteSpace: "nowrap"
                  }}
                >
                  + Add Product
                </button>
              </div>

              <div style={{
                background: "white",
                borderRadius: 10,
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                overflow: "auto"
              }}>
                {/* Desktop Table */}
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, display: window.innerWidth >= 768 ? "table" : "none" }}>
                  <thead>
                    <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                      {["Product", "Brand", "Country", "Category", "Barcode", "Packing", ""].map(h => (
                        <th key={h} style={{
                          padding: "8px 12px",
                          textAlign: "left",
                          fontSize: 10,
                          fontWeight: 700,
                          color: "#6B7280",
                          textTransform: "uppercase",
                          letterSpacing: 0.5
                        }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(p => {
                      const brand = findBrand(p.brand);
                      const country = findCountry(p.country);
                      const cat = findCat(p.category);
                      return (
                        <tr
                          key={p.id}
                          style={{ borderBottom: "1px solid #F3F4F6", background: "white" }}
                          onMouseEnter={e => (e.currentTarget.style.background = "#FAFAFA")}
                          onMouseLeave={e => (e.currentTarget.style.background = "white")}
                        >
                          <td style={{ padding: "8px 12px" }}>
                            <div style={{ fontWeight: 600, color: "#111", whiteSpace: "pre-line" }}>{p.name}</div>
                            {p.nameCn && <div style={{ fontSize: 10, color: "#9CA3AF" }}>{p.nameCn}</div>}
                          </td>
                          <td style={{ padding: "8px 12px", color: "#374151", fontSize: 11 }}>{brand?.label || "-"}</td>
                          <td style={{ padding: "8px 12px", fontSize: 11 }}>{country?.flag} {country?.label}</td>
                          <td style={{ padding: "8px 12px" }}>
                            <span style={{
                              background: "#F3F4F6",
                              padding: "2px 6px",
                              borderRadius: 4,
                              fontSize: 10,
                              fontWeight: 600
                            }}>
                              {cat?.label}
                            </span>
                          </td>
                          <td style={{ padding: "8px 12px", fontFamily: "monospace", fontSize: 10, color: "#6B7280" }}>{p.barcode}</td>
                          <td style={{ padding: "8px 12px", fontSize: 11, color: "#6B7280" }}>{p.packing}</td>
                          <td style={{ padding: "8px 12px" }}>
                            <div style={{ display: "flex", gap: 4 }}>
                              <button
                                onClick={() => setEditing(p)}
                                style={{
                                  padding: "3px 8px",
                                  borderRadius: 4,
                                  border: "1px solid #D1D5DB",
                                  background: "white",
                                  cursor: "pointer",
                                  fontSize: 10
                                }}
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => setProducts(prev => prev.filter(x => x.id !== p.id))}
                                style={{
                                  padding: "3px 8px",
                                  borderRadius: 4,
                                  border: "1px solid #FCA5A5",
                                  background: "#FEF2F2",
                                  color: "#DC2626",
                                  cursor: "pointer",
                                  fontSize: 10
                                }}
                              >
                                Del
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Mobile Cards */}
                <div style={{ display: window.innerWidth >= 768 ? "none" : "block" }}>
                  {filtered.map(p => {
                    const brand = findBrand(p.brand);
                    const country = findCountry(p.country);
                    const cat = findCat(p.category);
                    return (
                      <div key={p.id} style={{
                        padding: 16,
                        borderBottom: "1px solid #F3F4F6",
                        background: "white"
                      }}>
                        <div style={{ fontWeight: 700, color: "#111", marginBottom: 4, fontSize: 14 }}>{p.name}</div>
                        {p.nameCn && <div style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 8 }}>{p.nameCn}</div>}
                        <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4 }}>
                          <span style={{ fontWeight: 600 }}>Brand:</span> {brand?.label || "-"}
                        </div>
                        <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4 }}>
                          <span style={{ fontWeight: 600 }}>Country:</span> {country?.flag} {country?.label}
                        </div>
                        <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4 }}>
                          <span style={{ fontWeight: 600 }}>Category:</span> {cat?.label}
                        </div>
                        <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 4, fontFamily: "monospace" }}>
                          <span style={{ fontWeight: 600 }}>Barcode:</span> {p.barcode}
                        </div>
                        <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 12 }}>
                          <span style={{ fontWeight: 600 }}>Packing:</span> {p.packing}
                        </div>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            onClick={() => setEditing(p)}
                            style={{
                              flex: 1,
                              padding: "8px 12px",
                              borderRadius: 6,
                              border: "1px solid #D1D5DB",
                              background: "white",
                              cursor: "pointer",
                              fontSize: 12,
                              fontWeight: 600
                            }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => setProducts(prev => prev.filter(x => x.id !== p.id))}
                            style={{
                              flex: 1,
                              padding: "8px 12px",
                              borderRadius: 6,
                              border: "1px solid #FCA5A5",
                              background: "#FEF2F2",
                              color: "#DC2626",
                              cursor: "pointer",
                              fontSize: 12,
                              fontWeight: 600
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {filtered.length === 0 && (
                  <div style={{ padding: 32, textAlign: "center", color: "#9CA3AF", fontSize: 13 }}>
                    No products found
                  </div>
                )}
              </div>
            </>
          )
        )}

        {tab === "layout" && (
          <div style={{ height: window.innerWidth >= 768 ? "calc(100vh - 120px)" : "auto", minHeight: "60vh" }}>
            <LayoutEditor layout={layout} setLayout={setLayout} />
          </div>
        )}

      </div>
    </div>
  );
}
