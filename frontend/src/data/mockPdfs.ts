import type { PDFDocument } from "@/types/pdf";

export const mockPdfs: PDFDocument[] = [
  {
    id: "quantum-computing",
    name: "Introduction to Quantum Computing",
    url: "/assets/pdfs/quantum-computing.pdf",
    pageCount: 288,
    currentPage: 25,
    subject: "Physics",
    author: "Dr. Richard Feynman",
    dateAdded: "2023-09-15T14:30:00Z",
    lastAccessed: "2023-10-07T09:45:00Z",
    coverColor: "#3B82F6", // blue-500
  },
  {
    id: "machine-learning",
    name: "Advanced Machine Learning",
    url: "/assets/pdfs/machine-learning.pdf",
    pageCount: 412,
    subject: "Computer Science",
    author: "Dr. Andrew Ng",
    dateAdded: "2023-08-12T10:15:00Z",
    lastAccessed: "2023-10-05T16:20:00Z",
    coverColor: "#10B981", // emerald-500
  },
  {
    id: "psychology-learning",
    name: "The Psychology of Learning",
    url: "/assets/pdfs/psychology-learning.pdf",
    pageCount: 256,
    subject: "Psychology",
    author: "Dr. Jane Smith",
    dateAdded: "2023-07-28T08:45:00Z",
    lastAccessed: "2023-09-30T11:10:00Z",
    coverColor: "#F59E0B", // amber-500
  },
  {
    id: "intro-to-ai",
    name: "Introduction to AI",
    url: "/assets/pdfs/introduction-to-ai.pdf",
    pageCount: 42,
    subject: "Computer Science",
    author: "Dr. Alan Turing",
    dateAdded: "2023-10-01T14:30:00Z",
    lastAccessed: "2023-10-06T09:45:00Z",
    coverColor: "#6366F1", // indigo-500
  },
  {
    id: "neural-networks",
    name: "Neural Networks",
    url: "/assets/pdfs/neural-networks.pdf",
    pageCount: 56,
    subject: "Computer Science",
    author: "Dr. Geoffrey Hinton",
    dateAdded: "2023-09-25T10:15:00Z",
    lastAccessed: "2023-10-04T16:20:00Z",
    coverColor: "#8B5CF6", // violet-500
  },
];
