export interface PDFDocument {
  id: string;
  name: string;
  url: string;
  pageCount?: number;
}

export interface Highlight {
  id: string;
  text: string;
  page: number;
  color?: string;
}

export interface ExtractHighlightsPayload {
  documentId: string;
}
