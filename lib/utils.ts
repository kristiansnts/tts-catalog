import { CATEGORIES, COUNTRIES, BRANDS } from "./data";

export const findCat = (id: string) => CATEGORIES.find(c => c.id === id);
export const findCountry = (id: string) => COUNTRIES.find(c => c.id === id);
export const findBrand = (id: string) => BRANDS.find(b => b.id === id);

export const uid = () => Math.random().toString(36).slice(2, 10);
