"use client";

interface PDFViewerProps {
  pdfUrl: string;
  onLoadSuccess?: (pdf: any) => void;
}

export default function PDFViewer({ pdfUrl }: PDFViewerProps) {
  return (
    <div style={{
      height: '100%',
      background: '#1F2937'
    }}>
      <iframe
        src={pdfUrl}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block'
        }}
        title="PDF Viewer"
      />
    </div>
  );
}
