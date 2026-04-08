# TTS Catalog - Quick Start Guide

## 🎯 Project Created Successfully!

A Next.js-based Server-Driven UI product catalog system has been created in:
`/Users/rpay/Downloads/tts-catalog`

## 📁 Project Structure

```
tts-catalog/
├── app/
│   ├── admin/page.tsx           # Admin panel (product & layout management)
│   ├── catalog/page.tsx         # Public catalog view with print/PDF
│   ├── api/
│   │   ├── products/route.ts    # Products API endpoint
│   │   └── layout/route.ts      # Layout API endpoint
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Home (redirects to /admin)
│   └── globals.css              # Styles + print CSS
├── components/
│   ├── CatalogPage.tsx          # Single catalog page renderer
│   ├── PDFProductCard.tsx       # Product card component
│   ├── ProductForm.tsx          # Product add/edit form
│   └── LayoutEditor.tsx         # Visual layout tree editor
├── lib/
│   ├── types.ts                 # TypeScript types
│   ├── data.ts                  # Categories, countries, brands, samples
│   └── utils.ts                 # Helper functions
└── data/                        # Auto-created JSON storage
```

## 🚀 Running the Project

### Development Mode
```bash
cd /Users/rpay/Downloads/tts-catalog
npm run dev
```
**Currently running on:** http://localhost:3001

### Production Build
```bash
npm run build
npm start
```

## 📱 Features Implemented

### 1. Admin Panel (`/admin`)
- ✅ **Products Tab**
  - Add/edit/delete products
  - Search by name, Chinese name, barcode
  - Filter by country and category
  - Bulk management
  
- ✅ **Layout Tab**
  - Visual tree editor
  - Add/remove countries and categories
  - Configure columns per category
  - Drag-and-drop structure

### 2. Catalog View (`/catalog`)
- ✅ Print-optimized A4 pages
- ✅ Search functionality
- ✅ PDF export (browser print)
- ✅ Dynamic rendering from layout config
- ✅ Multi-language support (EN + CN)
- ✅ Country-organized sections

### 3. API Routes
- ✅ `GET /api/products` - Fetch all products
- ✅ `POST /api/products` - Save products
- ✅ `GET /api/layout` - Fetch layout config
- ✅ `POST /api/layout` - Save layout config

### 4. Data Persistence
- ✅ File-based JSON storage in `data/` directory
- ✅ Auto-creates directory on first save
- ✅ Loads sample data if no saved data exists

## 🎨 Design System

### Colors
- Primary: `#B91C1C` (Red 700)
- Country-specific accent colors for visual organization

### Fonts
- Display: Playfair Display (serif)
- Body: DM Sans (sans-serif)
- Chinese: Noto Sans SC

### Components
- Responsive admin interface
- Print-optimized catalog pages
- A4 portrait layout for PDF export

## 📊 Sample Data Included

- **35 Products** across multiple categories
- **13 Countries** with flags and colors
- **50+ Brands** mapped to countries
- **50+ Categories** for product classification
- **Pre-configured layout** with 4 country sections

## 🔧 Technology Stack

- **Next.js 16.2.2** - React framework with App Router
- **React 19.2.4** - UI library
- **TypeScript 6.0.2** - Type safety
- **Tailwind CSS 4.2.2** - Styling
- **File System API** - Data persistence

## 📝 Usage Instructions

### Adding a New Product
1. Go to `/admin`
2. Click "+ Add Product"
3. Fill in the form:
   - Name (English & Chinese)
   - Barcode
   - Country → Brand (auto-filters)
   - Category
   - Packing details
4. Click "Save"

### Customizing Layout
1. Go to `/admin` → Layout tab
2. Click "+ Country" to add a country section
3. Select the country section, click "+ Category" to add categories
4. Select category to configure columns (2/3/4)
5. Click "Remove" to delete sections/categories

### Printing/Exporting PDF
1. Go to `/catalog` or click "Preview & Print" in admin
2. Use browser's print function (Ctrl/Cmd + P)
3. Select "Save as PDF" as destination
4. Recommended: A4 size, portrait orientation

## 🌐 Routes

| Route      | Description                    |
|------------|--------------------------------|
| `/`        | Redirects to `/admin`         |
| `/admin`   | Admin panel                   |
| `/catalog` | Public catalog view           |

## 💾 Data Files

Auto-generated in `data/` directory:
- `products.json` - Product database
- `layout.json` - Catalog structure config

## 🔄 Conversion from Original

Original single-file JSX (455 lines) → Modular Next.js app:
- ✅ Server-side rendering
- ✅ API routes for persistence
- ✅ TypeScript for type safety
- ✅ Component-based architecture
- ✅ File-based routing
- ✅ Better separation of concerns

## 🎯 Next Steps

1. **Test the application:**
   - Visit http://localhost:3001
   - Try adding/editing products
   - Customize the layout
   - Generate a PDF

2. **Customize branding:**
   - Update company info in `app/catalog/page.tsx` (footer section)
   - Modify color scheme in `lib/data.ts` (COUNTRIES colors)

3. **Deploy:**
   - Run `npm run build` for production
   - Deploy to Vercel, Netlify, or any Node.js hosting

## 📞 Support

For questions or issues with the Next.js implementation, check:
- Next.js docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs

---

**Created:** April 8, 2026
**Based on:** tts-catalog-sdui (1).jsx
**Framework:** Next.js 16 + TypeScript + Tailwind CSS
