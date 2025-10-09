export interface Course {
  id: string;
  title: string;
  subject: string;
  class: string;
  pages: number;
  coverImage?: string;
  coverColor: string;
  uploadDate: string;
  lastRead?: string;
  progress?: number;
}

export const sampleCourses: Course[] = [
  {
    id: "1",
    title: "Introduction to Calculus",
    subject: "Math",
    class: "Class 1",
    pages: 120,
    coverColor: "#2dd4bf",
    uploadDate: "2024-01-15",
    lastRead: "2024-01-20",
    progress: 65
  },
  {
    id: "2",
    title: "Physics Fundamentals",
    subject: "Science",
    class: "Class 2",
    pages: 150,
    coverColor: "#2dd4bf",
    uploadDate: "2024-01-10",
    lastRead: "2024-01-18",
    progress: 42
  },
  {
    id: "3",
    title: "World History",
    subject: "History",
    class: "Class 3",
    pages: 180,
    coverColor: "#2dd4bf",
    uploadDate: "2024-01-08",
    lastRead: "2024-01-19",
    progress: 78
  },
  {
    id: "4",
    title: "English Literature",
    subject: "English",
    class: "Class 4",
    pages: 200,
    coverColor: "#2dd4bf",
    uploadDate: "2024-01-12",
    lastRead: "2024-01-17",
    progress: 23
  }
];

export const subjects = [
  "All Subjects",
  "Mathematics",
  "Physics", 
  "Chemistry",
  "Biology",
  "English",
  "History",
  "Geography",
  "Economics",
  "Computer Science"
];

export const classes = [
  "All Classes",
  "Class 9",
  "Class 10", 
  "Class 11",
  "Class 12"
];