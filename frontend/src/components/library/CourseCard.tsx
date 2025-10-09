import * as React from "react";
import Image from "next/image";
import { Course } from "@/data/mockCourses";
import { useRouter } from "next/navigation";

interface CourseCardProps {
  course: Course;
  onClick?: (course: Course) => void;
}

export function CourseCard({ course, onClick }: CourseCardProps) {
  const router = useRouter();
  
  const handleClick = () => {
    if (onClick) {
      onClick(course);
    } else {
      // Navigate to the reader page
      router.push(`/reader?id=${course.id}`);
    }
  };
  
  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer"
    >
      {/* Card Container */}
      <div>
        {/* Book Cover */}
        <div 
          className="aspect-[4/5.5] mb-2 rounded-lg flex items-center justify-center relative overflow-hidden"
          style={{ backgroundColor: course.coverColor }}
        >
          {course.coverImage ? (
            <div className="relative w-full h-full">
              <Image
                src={course.coverImage}
                alt={`${course.title} cover`}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="h-full w-full flex items-center justify-center">
              {course.subject === "Math" && (
                <div className="text-center text-white px-6">
                  <div className="text-3xl font-bold mb-2">Calculus</div>
                  <svg className="w-28 h-28 mx-auto" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="1">
                    <path d="M10,70 L30,10 L70,90 L90,30" />
                    <path d="M10,50 L90,50" strokeDasharray="5 5" />
                    <path d="M50,10 L50,90" strokeDasharray="5 5" />
                  </svg>
                </div>
              )}
              {course.subject === "Science" && (
                <div className="text-center text-white">
                  <div className="text-3xl font-bold mb-4">Physics</div>
                </div>
              )}
              {course.subject === "History" && (
                <div className="text-center text-white">
                  <div className="text-2xl font-bold">World History</div>
                </div>
              )}
              {course.subject === "English" && (
                <div className="text-center text-white">
                  <div className="text-2xl font-bold">English Literature</div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Card Info */}
        <div>
          <h3 className="text-base font-medium text-white mb-0.5 line-clamp-1">
            {course.title}
          </h3>
          <p className="text-sm text-gray-400 mb-0.5">
            {course.subject}
          </p>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{course.class}</span>
            <span>{course.pages} pages</span>
          </div>
        </div>
      </div>
    </div>
  );
}