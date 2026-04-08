# TTS Catalog - Next.js SDUI

A Server-Driven UI (SDUI) product catalog application for PT. TTS Mitra Abadi built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Admin Panel** - Manage products and catalog layout
- **Dynamic Catalog** - Server-driven UI that renders from JSON configuration
- **PDF Export** - Print-friendly catalog pages with A4 layout
- **Search & Filters** - Search products by name, Chinese name, or barcode
- **Multi-country Support** - Organize products by country and category
- **Flexible Layout** - Drag-and-drop layout editor for customizing catalog structure

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
tts-catalog/
├── app/
│   ├── admin/          # Admin panel page
│   ├── catalog/        # Public catalog view
│   ├── api/            # API routes for data persistence
│   │   ├── products/   # Products CRUD API
│   │   └── layout/     # Layout configuration API
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page (redirects to admin)
│   └── globals.css     # Global styles + print CSS
├── components/
│   ├── CatalogPage.tsx      # Catalog page component
│   ├── PDFProductCard.tsx   # Product card component
│   ├── ProductForm.tsx      # Product edit form
│   └── LayoutEditor.tsx     # Layout tree editor
├── lib/
│   ├── types.ts        # TypeScript type definitions
│   ├── data.ts         # Static data (categories, countries, brands)
│   └── utils.ts        # Utility functions
└── data/               # JSON storage for products & layout
```

## Usage

### Admin Panel (`/admin`)

1. **Products Tab**: Add, edit, delete products. Filter by country and category.
2. **Layout Tab**: Configure catalog structure by adding countries and categories.
3. **Preview**: Click "Preview & Print" to see the catalog and export to PDF.

### Catalog View (`/catalog`)

- Search products by name, Chinese name, or barcode
- Print or save as PDF using the browser's print function
- Organized by country and category as configured in the admin panel

## Data Persistence

Data is stored in JSON files in the `data/` directory:
- `products.json` - Product list
- `layout.json` - Catalog layout configuration

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **File-based storage** - Simple JSON persistence

## Customization

### Adding New Categories

Edit `lib/data.ts` and add to the `CATEGORIES` array:

```typescript
{id:"new-category",label:"NEW CATEGORY"}
```

### Adding New Countries

Edit `lib/data.ts` and add to the `COUNTRIES` array:

```typescript
{id:"country",label:"COUNTRY NAME",flag:"🇽🇽",color:"#HEX"}
```

### Adding New Brands

Edit `lib/data.ts` and add to the `BRANDS` array:

```typescript
{id:"brand-id",label:"Brand Name",country:"country-id"}
```

## License

ISC
