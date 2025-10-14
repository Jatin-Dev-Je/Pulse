"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { LibraryHeader } from "@/components/library/LibraryHeader";
import { LibraryFilters } from "@/components/library/LibraryFilters";
import { CourseCard } from "@/components/library/CourseCard";
import { UploadCard } from "@/components/library/UploadCard";
import { Course, sampleCourses } from "@/data/mockCourses";
import { mockPdfs } from "@/data/mockPdfs";
import { PDFDocument } from "@/types/pdf";
import { UploadPdfModal } from "@/components/modals/UploadPdfModal";

export default function LibraryPage() {
  const router = useRouter();
  const [courses] = React.useState<Course[]>(sampleCourses);
  const [pdfs] = React.useState<PDFDocument[]>(mockPdfs);
  const [filteredCourses, setFilteredCourses] = React.useState<Course[]>(sampleCourses);
  const [filteredPdfs, setFilteredPdfs] = React.useState<PDFDocument[]>(mockPdfs);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedSubject, setSelectedSubject] = React.useState("All Subjects");
  const [selectedClass, setSelectedClass] = React.useState("All Classes");
  const [isUploadModalOpen, setIsUploadModalOpen] = React.useState(false);

  // Filter courses and PDFs based on search query and filters
  React.useEffect(() => {
    // Filter courses
    let filteredCoursesResult = courses;

    if (searchQuery.trim()) {
      filteredCoursesResult = filteredCoursesResult.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.subject.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedSubject !== "All Subjects") {
      filteredCoursesResult = filteredCoursesResult.filter(course =>
        course.subject.toLowerCase() === selectedSubject.toLowerCase()
      );
    }

    if (selectedClass !== "All Classes") {
      filteredCoursesResult = filteredCoursesResult.filter(course =>
        course.class === selectedClass
      );
    }

    setFilteredCourses(filteredCoursesResult);

    // Filter PDFs
    let filteredPdfsResult = pdfs;

    if (searchQuery.trim()) {
      filteredPdfsResult = filteredPdfsResult.filter(pdf =>
        pdf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (pdf.subject && pdf.subject.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (selectedSubject !== "All Subjects") {
      filteredPdfsResult = filteredPdfsResult.filter(pdf =>
        pdf.subject && pdf.subject.toLowerCase() === selectedSubject.toLowerCase()
      );
    }

    setFilteredPdfs(filteredPdfsResult);
  }, [courses, pdfs, searchQuery, selectedSubject, selectedClass]);

  const handleUpload = (file: File) => {
    // In a real app, you would upload the file to the backend
    // and get a document ID and other metadata in return
    console.log("Uploading file:", file.name);
    
    // Create a new PDF document object
    const newPdf: PDFDocument = {
      id: `pdf-${Date.now()}`,
      name: file.name.replace('.pdf', ''),
      url: URL.createObjectURL(file),
      pageCount: 1, // This would be determined by the PDF library
      dateAdded: new Date().toISOString(),
      subject: "Uploaded",
      coverColor: "#6366F1", // indigo-500
    };
    
    // Navigate to the reader page with the new PDF ID
    router.push(`/reader?id=${newPdf.id}`);
  };

  const handleCourseClick = (course: Course) => {
    // Navigate to reader page or open course
    console.log("Opening course:", course.title);
  };

  const handlePdfClick = (pdf: PDFDocument) => {
    router.push(`/reader?id=${pdf.id}`);
  };

  return (
    <div className="bg-[#0F111A] h-full">
      {/* Content Area */}
      <div className="pt-6 pb-6 px-8 max-w-7xl mx-auto">
        <LibraryHeader />
        
        {/* Filters */}
        <LibraryFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
          selectedClass={selectedClass}
          onClassChange={setSelectedClass}
        />

        {/* Course Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-6">
          {/* Course Cards */}
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onClick={handleCourseClick}
            />
          ))}
          
          {/* PDF Cards */}
          {filteredPdfs.map((pdf) => (
            <div 
              key={pdf.id}
              onClick={() => handlePdfClick(pdf)}
              className="group cursor-pointer"
            >
              <div 
                className="aspect-[3/4] mb-2 rounded-lg flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: pdf.coverColor || "#4B5563" }}
              >
                <div className="text-center text-white p-4">
                  <div className="text-lg font-bold mb-2 line-clamp-2">{pdf.name}</div>
                  <div className="text-sm text-white/70 mb-6">{pdf.subject || "Document"}</div>
                  <svg className="w-16 h-16 mx-auto opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="font-medium text-gray-100 line-clamp-1">{pdf.name}</h3>
              <p className="text-sm text-gray-400">{pdf.pageCount} pages</p>
            </div>
          ))}
          
          {/* Upload Card */}
          <div
            onClick={() => setIsUploadModalOpen(true)} 
            className="group cursor-pointer border-2 border-dashed border-gray-600 rounded-xl flex flex-col items-center justify-center hover:border-blue-400 hover:bg-blue-400/5 hover:scale-[1.02] transition-all duration-300"
            style={{ aspectRatio: '3/4' }}
          >
            <div className="text-center">
              {/* Plus Icon */}
              <svg className="w-12 h-12 mb-2 text-gray-400 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <p className="text-gray-400 group-hover:text-blue-400 text-sm transition-colors duration-300">Upload new PDF</p>
            </div>
          </div>
        </div>
        
        {/* Upload PDF Modal */}
        <UploadPdfModal 
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
          onUpload={handleUpload}
        />

        {/* Empty State */}
        {filteredCourses.length === 0 && filteredPdfs.length === 0 && searchQuery && (
          <div className="text-center py-12 mt-8">
            <div className="text-gray-400 mb-2">No results found</div>
            <div className="text-sm text-gray-500">
              Try adjusting your search or filters
            </div>
          </div>
        )}
      </div>
    </div>
  );
}