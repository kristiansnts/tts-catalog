import { NextResponse } from "next/server";
import { CatalogLayout } from "@/lib/types";
import { INITIAL_LAYOUT } from "@/lib/data";
import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "layout.json");

async function ensureDataDir() {
  const dataDir = path.join(process.cwd(), "data");
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

async function readLayout(): Promise<CatalogLayout> {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return INITIAL_LAYOUT;
  }
}

async function writeLayout(layout: CatalogLayout) {
  await ensureDataDir();
  await fs.writeFile(DATA_FILE, JSON.stringify(layout, null, 2));
}

export async function GET() {
  const layout = await readLayout();
  return NextResponse.json(layout);
}

export async function POST(request: Request) {
  const layout = await request.json();
  await writeLayout(layout);
  return NextResponse.json({ success: true });
}
