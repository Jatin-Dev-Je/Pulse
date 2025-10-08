export interface PDFDocument {
  id: string;
  name: string;
  url: string;
  pageCount?: number;
  currentPage?: number;
  coverImage?: string;
  coverColor?: string;
  subject?: string;
  author?: string;
  dateAdded?: string;
  lastAccessed?: string;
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
