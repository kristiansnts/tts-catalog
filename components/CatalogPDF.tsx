import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import { Product, Country, Category } from '@/lib/types';

// Register local Chinese font
Font.register({
  family: 'NotoSansCJK',
  src: '/fonts/NotoSansCJKsc-Regular.otf',
});

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#ffffff',
    padding: 0,
  },
  cover: {
    backgroundColor: '#B91C1C',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  coverLogo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    border: '3px solid rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  coverLogoText: {
    fontSize: 22,
    fontWeight: 900,
    color: '#ffffff',
  },
  coverTitle: {
    fontSize: 38,
    fontWeight: 900,
    color: '#ffffff',
    letterSpacing: 5,
    marginBottom: 4,
  },
  coverSubtitle: {
    fontSize: 20,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 7,
  },
  countryBar: {
    backgroundColor: '#B91C1C',
    padding: '10px 24px',
  },
  countryText: {
    fontSize: 14,
    fontWeight: 900,
    color: '#ffffff',
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  brandText: {
    fontSize: 10,
    fontWeight: 700,
    color: '#555555',
    letterSpacing: 1,
    opacity: 0.35,
    textAlign: 'center',
    paddingTop: 12,
  },
  categoryBadge: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    padding: '12px 0 20px',
  },
  categoryBadgeInner: {
    backgroundColor: '#B91C1C',
    color: '#ffffff',
    padding: '6px 24px',
    borderRadius: 16,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 1.5,
  },
  productGrid: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: '20px 24px 80px',
    gap: 16,
  },
  productCard: {
    width: '30%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 30,
    break: 'inside-avoid',
    wrap: false,
  },
  productImage: {
    width: 130,
    height: 145,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    marginBottom: 12,
    border: '1.5px solid #E5E7EB',
  },
  productName: {
    fontSize: 12,
    fontWeight: 700,
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 4,
  },
  productNameCn: {
    fontSize: 11.5,
    fontFamily: 'NotoSansCJK',
    color: '#555555',
    textAlign: 'center',
    marginBottom: 4,
  },
  productBarcode: {
    fontSize: 10.5,
    color: '#333333',
    fontFamily: 'Courier',
    textAlign: 'center',
    marginBottom: 6,
  },
  productDivider: {
    width: 44,
    height: 1.5,
    backgroundColor: '#B91C1C',
    borderRadius: 1,
    marginBottom: 7,
  },
  productPacking: {
    fontSize: 10.5,
    color: '#222222',
    textAlign: 'center',
  },
  productSize: {
    fontSize: 9.5,
    color: '#666666',
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#B91C1C',
    height: 26,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageNumber: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: '1px 12px',
    fontSize: 10,
    fontWeight: 700,
    color: '#B91C1C',
  },
});

interface CatalogPDFProps {
  products: Product[];
  layout: any;
  countries: Country[];
  categories: Category[];
}

export const CatalogPDF = ({ products, layout, countries, categories }: CatalogPDFProps) => {
  let pageNum = 2; // Start at 2 because cover is page 1

  const findCountry = (id: string) => countries.find(c => c.id === id);
  const findCategory = (id: string) => categories.find(c => c.id === id);
  const getProducts = (countryId: string, categoryId: string) => {
    return products.filter(p => p.country === countryId && p.category === categoryId);
  };

  // Function to chunk products into pages
  const chunkProducts = (products: Product[], itemsPerPage: number) => {
    const chunks = [];
    for (let i = 0; i < products.length; i += itemsPerPage) {
      chunks.push(products.slice(i, i + itemsPerPage));
    }
    return chunks;
  };

  return (
    <Document>
      {/* Cover Page */}
      <Page size="A4" style={styles.page}>
        <View style={styles.cover}>
          <View style={styles.coverLogo}>
            <Text style={styles.coverLogoText}>TTS</Text>
          </View>
          <Text style={styles.coverTitle}>PRODUCT</Text>
          <Text style={styles.coverSubtitle}>CATALOGUE</Text>
        </View>
      </Page>

      {/* Product Pages */}
      {(layout.children || []).map((section: any) => {
        const country = findCountry(section.props?.countryId);
        if (!country) return null;

        return (section.children || []).map((cg: any) => {
          const category = findCategory(cg.props?.categoryId);
          if (!category) return null;

          const prods = getProducts(country.id, category.id);
          if (!prods.length) return null;

          // Get columns from layout configuration (default to 3 if not set)
          const columns = cg.props?.columns || 3;
          
          // Calculate products per page based on columns
          // 2 rows is safe for all column counts
          const productsPerPage = columns * 2;
          
          // Split products into pages
          const productPages = chunkProducts(prods, productsPerPage);

          return productPages.map((pageProducts, pageIndex) => {
            const currentPage = pageNum++;
            const isFirstPageOfCategory = pageIndex === 0;

            // Calculate card width based on columns
            // With 3 columns and gaps, each card is ~30%
            // With 4 columns and gaps, each card is ~22%
            const cardWidth = columns === 4 ? '22%' : columns === 2 ? '45%' : '30%';

            return (
              <Page key={`${country.id}-${category.id}-${pageIndex}`} size="A4" style={styles.page}>
                {/* Country Bar - show on first page of category */}
                {isFirstPageOfCategory && (
                  <View style={[styles.countryBar, { backgroundColor: country.color }]}>
                    <Text style={styles.countryText}>
                      {country.label}
                    </Text>
                  </View>
                )}

                {/* Category Badge - show on first page of category */}
                {isFirstPageOfCategory && (
                  <View style={styles.categoryBadge}>
                    <View style={[styles.categoryBadgeInner, { backgroundColor: country.color }]}>
                      <Text>{category.label}</Text>
                    </View>
                  </View>
                )}

                {/* Products Grid */}
                <View style={styles.productGrid}>
                  {pageProducts.map(p => (
                    <View key={p.id} style={[styles.productCard, { width: cardWidth }]}>
                      <View style={styles.productImage} />
                      <Text style={styles.productName}>{p.name}</Text>
                      {p.nameCn && <Text style={styles.productNameCn}>({p.nameCn})</Text>}
                      <Text style={styles.productBarcode}>({p.barcode})</Text>
                      <View style={styles.productDivider} />
                      <Text style={styles.productPacking}>{p.packing}</Text>
                      {p.cartonSize && (
                        <Text style={styles.productSize}>Carton: {p.cartonSize}</Text>
                      )}
                      {p.productSize && (
                        <Text style={styles.productSize}>Product: {p.productSize}</Text>
                      )}
                    </View>
                  ))}
                </View>

                {/* Footer */}
                <View style={[styles.footer, { backgroundColor: country.color }]}>
                  <View style={styles.pageNumber}>
                    <Text>{currentPage}</Text>
                  </View>
                </View>
              </Page>
            );
          });
        });
      })}
    </Document>
  );
};
