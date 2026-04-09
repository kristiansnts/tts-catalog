/**
 * Custom hook for managing catalog data with localStorage
 */

import { useState, useEffect } from "react";
import { Product, CatalogLayout } from "../types";
import { saveProducts, loadProducts, saveLayout, loadLayout } from "../storage";

export function useCatalogStorage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [layout, setLayout] = useState<CatalogLayout | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const cachedProducts = loadProducts();
    const cachedLayout = loadLayout();

    if (cachedProducts) {
      setProducts(cachedProducts);
    }
    if (cachedLayout) {
      setLayout(cachedLayout);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (isLoaded && products.length > 0) {
      saveProducts(products);
    }
  }, [products, isLoaded]);

  useEffect(() => {
    if (isLoaded && layout) {
      saveLayout(layout);
    }
  }, [layout, isLoaded]);

  const updateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    saveProducts(newProducts);
  };

  const updateLayout = (newLayout: CatalogLayout) => {
    setLayout(newLayout);
    saveLayout(newLayout);
  };

  return {
    products,
    layout,
    isLoaded,
    setProducts: updateProducts,
    setLayout: updateLayout,
  };
}
