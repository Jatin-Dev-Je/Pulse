import PDFReader from "@/components/reader/PDFReader";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF Reader - Pulse",
  description: "Read, annotate and chat with your documents",
};

export default function ReaderPage() {
  return <PDFReader />;
}
