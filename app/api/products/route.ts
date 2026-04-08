import { NextResponse } from "next/server";
import { Product } from "@/lib/types";
import { SAMPLE_PRODUCTS } from "@/lib/data";
import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "products.json");

async function ensureDataDir() {
  const dataDir = path.join(process.cwd(), "data");
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

async function readProducts(): Promise<Product[]> {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return SAMPLE_PRODUCTS;
  }
}

async function writeProducts(products: Product[]) {
  await ensureDataDir();
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2));
}

export async function GET() {
  const products = await readProducts();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const products = await request.json();
  await writeProducts(products);
  return NextResponse.json({ success: true });
}
