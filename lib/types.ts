export interface Category {
  id: string;
  label: string;
}

export interface Country {
  id: string;
  label: string;
  flag: string;
  color: string;
}

export interface Brand {
  id: string;
  label: string;
  country: string;
}

export interface Product {
  id: string;
  name: string;
  nameCn?: string;
  barcode: string;
  brand: string;
  country: string;
  category: string;
  packing: string;
  cartonSize?: string;
  productSize?: string;
  imageUrl?: string;
}

export interface CategoryGroupNode {
  id: string;
  type: "category-group";
  props: {
    categoryId: string;
    columns: number;
  };
}

export interface CountrySectionNode {
  id: string;
  type: "country-section";
  props: {
    countryId: string;
  };
  children: CategoryGroupNode[];
}

export interface CatalogLayout {
  id: string;
  type: "catalog";
  props: {
    title: string;
  };
  children: CountrySectionNode[];
}

export type LayoutNode = CatalogLayout | CountrySectionNode | CategoryGroupNode;
