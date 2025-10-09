"use client";

import * as React from "react";
import { LibraryHeader } from "@/components/library/LibraryHeader";
import { LibraryFilters } from "@/components/library/LibraryFilters";
import { CourseCard } from "@/components/library/CourseCard";
import { UploadCard } from "@/components/library/UploadCard";
import { Course, sampleCourses } from "@/data/mockCourses";

export default function LibraryPage() {
  const [courses] = React.useState<Course[]>(sampleCourses);
  const [filteredCourses, setFilteredCourses] = React.useState<Course[]>(sampleCourses);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedSubject, setSelectedSubject] = React.useState("All Subjects");
  const [selectedClass, setSelectedClass] = React.useState("All Classes");

  // Filter courses based on search query and filters
  React.useEffect(() => {
    let filtered = courses;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.subject.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by subject
    if (selectedSubject !== "All Subjects") {
      filtered = filtered.filter(course =>
        course.subject.toLowerCase() === selectedSubject.toLowerCase()
      );
    }

    // Filter by class
    if (selectedClass !== "All Classes") {
      filtered = filtered.filter(course =>
        course.class === selectedClass
      );
    }

    setFilteredCourses(filtered);
  }, [courses, searchQuery, selectedSubject, selectedClass]);

  const handleUpload = (file: File) => {
    // Mock upload functionality
    console.log("Uploading file:", file.name);
    // In real app, this would upload the file and add to courses
  };

  const handleCourseClick = (course: Course) => {
    // Navigate to reader page or open course
    console.log("Opening course:", course.title);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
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
      <div className="grid grid-cols-5 gap-6">
        {/* Course Cards */}
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onClick={handleCourseClick}
          />
        ))}
        
        {/* Upload Card */}
        <UploadCard onUpload={handleUpload} />
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">No books found</div>
          <div className="text-sm text-gray-500">
            Try adjusting your search or filters
          </div>
        </div>
      )}
    </div>
  );
}