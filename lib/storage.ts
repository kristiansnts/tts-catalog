/**
 * LocalStorage utilities for saving and loading products and layout
 * Used for PDF generation and data persistence
 */

import { Product, CatalogLayout } from "./types";

const STORAGE_KEYS = {
  PRODUCTS: "tts-catalog-products",
  LAYOUT: "tts-catalog-layout",
} as const;

/**
 * Save products to localStorage
 */
export function saveProducts(products: Product[]): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  } catch (error) {
    console.error("Failed to save products to localStorage:", error);
  }
}

/**
 * Load products from localStorage
 */
export function loadProducts(): Product[] | null {
  try {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!data) return null;
    return JSON.parse(data) as Product[];
  } catch (error) {
    console.error("Failed to load products from localStorage:", error);
    return null;
  }
}

/**
 * Save layout to localStorage
 */
export function saveLayout(layout: CatalogLayout): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.LAYOUT, JSON.stringify(layout));
  } catch (error) {
    console.error("Failed to save layout to localStorage:", error);
  }
}

/**
 * Load layout from localStorage
 */
export function loadLayout(): CatalogLayout | null {
  try {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(STORAGE_KEYS.LAYOUT);
    if (!data) return null;
    return JSON.parse(data) as CatalogLayout;
  } catch (error) {
    console.error("Failed to load layout from localStorage:", error);
    return null;
  }
}

/**
 * Clear all catalog data from localStorage
 */
export function clearCatalogData(): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.LAYOUT);
  } catch (error) {
    console.error("Failed to clear catalog data from localStorage:", error);
  }
}

/**
 * Export catalog data as JSON for backup/download
 */
export function exportCatalogData(): { products: Product[]; layout: CatalogLayout } | null {
  const products = loadProducts();
  const layout = loadLayout();
  
  if (!products || !layout) return null;
  
  return { products, layout };
}

/**
 * Import catalog data from JSON backup
 */
export function importCatalogData(data: { products: Product[]; layout: CatalogLayout }): boolean {
  try {
    if (!data.products || !data.layout) return false;
    saveProducts(data.products);
    saveLayout(data.layout);
    return true;
  } catch (error) {
    console.error("Failed to import catalog data:", error);
    return false;
  }
}
