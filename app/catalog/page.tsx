"use client";

import { useState, useEffect } from "react";
import { CatalogLayout, Product } from "@/lib/types";
import { findCountry, findCat } from "@/lib/utils";
import { loadProducts, loadLayout } from "@/lib/storage";
import { CatalogPage } from "@/components/CatalogPage";
import dynamic from 'next/dynamic';
import Link from "next/link";
import { pdf } from '@react-pdf/renderer';
import { CatalogPDF } from "@/components/CatalogPDF";
import { COUNTRIES, CATEGORIES } from "@/lib/data";

// Dynamically import PDFViewer to avoid SSR issues
const PDFViewer = dynamic(() => import('@/components/PDFViewer'), {
  ssr: false,
  loading: () => (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: '#4B5563',
      color: 'white'
    }}>
      Loading PDF Viewer...
    </div>
  )
});

export default function CatalogView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [layout, setLayout] = useState<CatalogLayout | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'html' | 'pdf'>('pdf');
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [generatingPdf, setGeneratingPdf] = useState(false);

  useEffect(() => {
    // Try to load from localStorage first for instant PDF generation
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
        setLoading(false);
      });
    }
  }, []);

  // Generate PDF when products and layout are loaded
  useEffect(() => {
    if (!loading && products.length > 0 && layout && viewMode === 'pdf' && !pdfUrl) {
      generatePDF();
    }
  }, [loading, products, layout, viewMode, pdfUrl]);

  const generatePDF = async () => {
    if (generatingPdf) return;
    
    setGeneratingPdf(true);
    try {
      const blob = await pdf(
        <CatalogPDF 
          products={products}
          layout={layout!}
          countries={COUNTRIES}
          categories={CATEGORIES}
        />
      ).toBlob();
      
      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setGeneratingPdf(false);
    }
  };

  const loadExternalPDF = () => {
    // Regenerate PDF from current data
    setPdfUrl(null);
    if (products.length > 0 && layout) {
      generatePDF();
    }
  };

  const downloadPDF = async () => {
    if (!pdfUrl) {
      await generatePDF();
      return;
    }
    
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'TTS-Product-Catalogue.pdf';
    link.click();
  };

  if (loading || !layout) {
    return (
      <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#4B5563" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: "#B91C1C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", margin: "0 auto 10px" }}>TTS</div>
          <div style={{ color: "#E5E7EB", fontSize: 13 }}>Loading catalog...</div>
        </div>
      </div>
    );
  }

  if (viewMode === 'pdf') {
    if (generatingPdf || !pdfUrl) {
      return (
        <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#4B5563" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: "#B91C1C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", margin: "0 auto 10px" }}>TTS</div>
            <div style={{ color: "#E5E7EB", fontSize: 13 }}>Generating PDF...</div>
          </div>
        </div>
      );
    }

    if (!pdfUrl) {
      return (
        <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#4B5563" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: "#B91C1C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", margin: "0 auto 10px" }}>TTS</div>
            <div style={{ color: "#E5E7EB", fontSize: 13 }}>Loading PDF...</div>
          </div>
        </div>
      );
    }

    return (
      <div style={{ height: '100vh', width: '100vw' }}>
        <PDFViewer pdfUrl={pdfUrl} />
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
    <div className="catalog-outer" style={{ minHeight: "100vh", background: "#4B5563" }}>
      {/* PDF Viewer Toolbar - Hidden on print */}
      <div className="no-print" style={{
        background: "#1F2937",
        borderBottom: "1px solid #374151",
        padding: "12px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: "#B91C1C",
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
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "white", fontFamily: "'DM Sans',sans-serif" }}>
              Product Catalogue
            </div>
            <div style={{ fontSize: 11, color: "#9CA3AF", fontFamily: "'DM Sans',sans-serif" }}>
              PDF Preview
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, position: "relative", minWidth: 250 }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              style={{
                width: "100%",
                padding: "9px 12px 9px 36px",
                borderRadius: 8,
                border: "1px solid #374151",
                outline: "none",
                fontSize: 13,
                background: "#374151",
                color: "white",
                boxSizing: "border-box",
                fontFamily: "'DM Sans',sans-serif"
              }}
            />
            <span style={{
              position: "absolute",
              left: 12,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 14,
              opacity: 0.5
            }}>
              🔍
            </span>
          </div>
          <button onClick={handlePrint} style={{
            padding: "9px 18px",
            borderRadius: 8,
            border: "none",
            background: "#B91C1C",
            color: "white",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 700,
            fontFamily: "'DM Sans',sans-serif",
            display: "flex",
            alignItems: "center",
            gap: 6,
            whiteSpace: "nowrap",
            transition: "background 0.2s"
          }}>
            🖨️ Print / Save PDF
          </button>
          <button
            onClick={() => setViewMode('pdf')}
            style={{
              padding: "9px 18px",
              borderRadius: 8,
              border: "1px solid #4B5563",
              background: "#374151",
              color: "white",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "'DM Sans',sans-serif",
              display: "flex",
              alignItems: "center",
              gap: 6
            }}
          >
            📄 PDF View
          </button>
          <Link href="/admin" style={{
            padding: "9px 18px",
            borderRadius: 8,
            border: "1px solid #4B5563",
            background: "#374151",
            color: "white",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontFamily: "'DM Sans',sans-serif",
            textDecoration: "none",
            whiteSpace: "nowrap"
          }}>
            ← Admin
          </Link>
        </div>
      </div>

      {/* PDF Content Area */}
      <div style={{ padding: "40px 20px", maxWidth: 900, margin: "0 auto" }}>
      {/* Cover */}
      <div className="catalog-cover print-page" style={{
        background: "linear-gradient(140deg,#7F1D1D 0%,#991B1B 35%,#B91C1C 100%)",
        minHeight: 900,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "50px 24px",
        position: "relative",
        overflow: "hidden",
        maxWidth: 820,
        margin: "0 auto 40px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        borderRadius: 4
      }}>
        <div style={{
          position: "absolute",
          right: 16,
          top: 40,
          bottom: 40,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          opacity: 0.25
        }}>
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} style={{ color: "white", fontSize: 8, letterSpacing: 4 }}>✦ ✦ ✦ ✦ ✦</div>
          ))}
        </div>
        <div style={{
          width: 90,
          height: 90,
          borderRadius: "50%",
          border: "3px solid rgba(255,255,255,0.3)",
          background: "rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          fontWeight: 900,
          color: "white",
          marginBottom: 20,
          fontFamily: "'Playfair Display',serif"
        }}>
          TTS
        </div>
        <h1 style={{
          fontSize: 38,
          fontWeight: 900,
          color: "white",
          margin: 0,
          letterSpacing: 5,
          fontFamily: "'Playfair Display',serif",
          textAlign: "center"
        }}>
          PRODUCT
        </h1>
        <p style={{
          fontSize: 20,
          color: "rgba(255,255,255,0.6)",
          margin: "4px 0 0",
          letterSpacing: 7,
          fontFamily: "'DM Sans',sans-serif"
        }}>
          CATALOGUE
        </p>
      </div>

      {/* Pages */}
      <div className="catalog-wrapper" style={{ maxWidth: 820, margin: "0 auto", padding: "0" }}>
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
      </div>

      {/* Footer — hidden when printing */}
      <div className="no-print" style={{
        background: "#1F2937",
        padding: "32px 24px",
        textAlign: "center",
        fontFamily: "'DM Sans',sans-serif",
        marginTop: 40
      }}>
        <div style={{ fontWeight: 700, color: "white", fontSize: 15, marginBottom: 4 }}>PT. TTS MITRA ABADI</div>
        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 11 }}>Jl. Pintu Besar Selatan No. 80 L, Pinangsia - Jakarta 11110</div>
        <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, marginTop: 3 }}>+62 857 8028 2169 · www.ttsmitraabadi.com</div>
      </div>
    </div>
  );
}
