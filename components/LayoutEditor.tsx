"use client";

import { useState } from "react";
import { CatalogLayout, LayoutNode, CountrySectionNode, CategoryGroupNode } from "@/lib/types";
import { CATEGORIES, COUNTRIES } from "@/lib/data";
import { findCountry, findCat, uid } from "@/lib/utils";

interface LayoutEditorProps {
  layout: CatalogLayout;
  setLayout: (layout: CatalogLayout) => void;
}

export default function LayoutEditor({ layout, setLayout }: LayoutEditorProps) {
  const [sel, setSel] = useState<string | null>(null);

  const findNode = (n: LayoutNode, id: string): LayoutNode | null => {
    if (n.id === id) return n;
    if ("children" in n) {
      for (const c of n.children || []) {
        const r = findNode(c as LayoutNode, id);
        if (r) return r;
      }
    }
    return null;
  };

  const selected = sel ? findNode(layout, sel) : null;

  const addCountry = () => {
    setLayout({
      ...layout,
      children: [
        ...(layout.children || []),
        {
          id: "s-" + uid(),
          type: "country-section",
          props: { countryId: "china" },
          children: []
        }
      ]
    });
  };

  const addCat = () => {
    if (!selected || selected.type !== "country-section") return;
    const nc: CategoryGroupNode = {
      id: "c-" + uid(),
      type: "category-group",
      props: { categoryId: "fruit-veg", columns: 3 }
    };
    const up = (n: LayoutNode): LayoutNode => {
      if (n.id === sel) {
        return { ...n, children: [...((n as any).children || []), nc] } as LayoutNode;
      }
      if ("children" in n) {
        return { ...n, children: (n.children || []).map(c => up(c as LayoutNode)) } as LayoutNode;
      }
      return n;
    };
    setLayout(up(layout) as CatalogLayout);
  };

  const remove = () => {
    if (!sel || sel === "root") return;
    const rm = (n: LayoutNode): LayoutNode => {
      if ("children" in n) {
        return {
          ...n,
          children: (n.children || [])
            .filter((c: any) => c.id !== sel)
            .map(c => rm(c as LayoutNode))
        } as LayoutNode;
      }
      return n;
    };
    setLayout(rm(layout) as CatalogLayout);
    setSel(null);
  };

  const setProp = (k: string, v: string | number) => {
    if (!sel) return;
    const up = (n: LayoutNode): LayoutNode => {
      if (n.id === sel) {
        return { ...n, props: { ...n.props, [k]: v } } as LayoutNode;
      }
      if ("children" in n) {
        return { ...n, children: (n.children || []).map(c => up(c as LayoutNode)) } as LayoutNode;
      }
      return n;
    };
    setLayout(up(layout) as CatalogLayout);
  };

  const I: React.CSSProperties = {
    width: "100%",
    padding: "8px 10px",
    borderRadius: 6,
    border: "1px solid #D1D5DB",
    fontSize: 12,
    outline: "none",
    boxSizing: "border-box"
  };

  const TreeNode = ({ node, depth }: { node: LayoutNode; depth: number }) => {
    const isSel = node.id === sel;
    const c = node.type === "country-section" ? findCountry((node as CountrySectionNode).props?.countryId) : null;
    const ct = node.type === "category-group" ? findCat((node as CategoryGroupNode).props?.categoryId) : null;
    let label = "📘 Catalog";
    if (c) label = `${c.flag} ${c.label}`;
    if (ct) label = `    ${ct.label} (${(node as CategoryGroupNode).props?.columns || 3}col)`;

    return (
      <div>
        <div
          onClick={() => setSel(node.id)}
          style={{
            padding: "7px 12px",
            paddingLeft: 12 + depth * 18,
            cursor: "pointer",
            background: isSel ? "#FEF2F2" : "transparent",
            borderLeft: isSel ? "3px solid #B91C1C" : "3px solid transparent",
            fontSize: 12,
            fontWeight: isSel ? 700 : 500,
            color: isSel ? "#991B1B" : "#374151",
            fontFamily: "'DM Sans',sans-serif"
          }}
        >
          {label}
        </div>
        {"children" in node && (node.children || []).map((c: any) => (
          <TreeNode key={c.id} node={c} depth={depth + 1} />
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", gap: 14, height: "100%", flexDirection: window.innerWidth >= 768 ? "row" : "column" }}>
      <div style={{
        width: window.innerWidth >= 768 ? 280 : "100%",
        background: "white",
        borderRadius: 10,
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        maxHeight: window.innerWidth >= 768 ? "none" : "400px"
      }}>
        <div style={{
          padding: "10px 14px",
          borderBottom: "1px solid #F3F4F6",
          fontSize: 11,
          fontWeight: 700,
          color: "#6B7280",
          textTransform: "uppercase",
          letterSpacing: 0.5
        }}>
          Layout Tree
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: "6px 0" }}>
          <TreeNode node={layout} depth={0} />
        </div>
        <div style={{ padding: 10, borderTop: "1px solid #F3F4F6", display: "flex", gap: 6 }}>
          <button
            onClick={addCountry}
            style={{
              flex: 1,
              padding: 7,
              borderRadius: 6,
              border: "1px solid #D1D5DB",
              background: "white",
              cursor: "pointer",
              fontSize: 11,
              fontWeight: 600
            }}
          >
            + Country
          </button>
          <button
            onClick={addCat}
            disabled={!selected || selected.type !== "country-section"}
            style={{
              flex: 1,
              padding: 7,
              borderRadius: 6,
              border: "none",
              background: selected?.type === "country-section" ? "#B91C1C" : "#E5E7EB",
              color: selected?.type === "country-section" ? "white" : "#9CA3AF",
              cursor: selected?.type === "country-section" ? "pointer" : "not-allowed",
              fontSize: 11,
              fontWeight: 600
            }}
          >
            + Category
          </button>
        </div>
      </div>

      <div style={{
        flex: 1,
        background: "white",
        borderRadius: 10,
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        padding: 18
      }}>
        {selected ? (
          <div>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14
            }}>
              <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Properties</h4>
              {sel !== "root" && (
                <button
                  onClick={remove}
                  style={{
                    padding: "5px 12px",
                    borderRadius: 6,
                    border: "1px solid #FCA5A5",
                    background: "#FEF2F2",
                    color: "#DC2626",
                    cursor: "pointer",
                    fontSize: 11,
                    fontWeight: 600
                  }}
                >
                  Remove
                </button>
              )}
            </div>
            {selected.type === "country-section" && (
              <div>
                <label style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#6B7280",
                  display: "block",
                  marginBottom: 3
                }}>
                  Country
                </label>
                <select
                  style={I}
                  value={(selected as CountrySectionNode).props?.countryId || ""}
                  onChange={e => setProp("countryId", e.target.value)}
                >
                  {COUNTRIES.map(c => (
                    <option key={c.id} value={c.id}>{c.flag} {c.label}</option>
                  ))}
                </select>
              </div>
            )}
            {selected.type === "category-group" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div>
                  <label style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#6B7280",
                    display: "block",
                    marginBottom: 3
                  }}>
                    Category
                  </label>
                  <select
                    style={I}
                    value={(selected as CategoryGroupNode).props?.categoryId || ""}
                    onChange={e => setProp("categoryId", e.target.value)}
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#6B7280",
                    display: "block",
                    marginBottom: 3
                  }}>
                    Columns per row
                  </label>
                  <select
                    style={I}
                    value={(selected as CategoryGroupNode).props?.columns || 3}
                    onChange={e => setProp("columns", parseInt(e.target.value))}
                  >
                    <option value={2}>2 columns</option>
                    <option value={3}>3 columns (PDF default)</option>
                    <option value={4}>4 columns</option>
                  </select>
                </div>
              </div>
            )}
            {selected.type === "catalog" && (
              <div>
                <label style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#6B7280",
                  display: "block",
                  marginBottom: 3
                }}>
                  Title
                </label>
                <input
                  style={I}
                  value={selected.props?.title || ""}
                  onChange={e => setProp("title", e.target.value)}
                />
              </div>
            )}
          </div>
        ) : (
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            color: "#9CA3AF",
            fontSize: 13
          }}>
            Select a node to edit
          </div>
        )}
      </div>
    </div>
  );
}
