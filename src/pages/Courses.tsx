import { DashboardLayout } from "@/components/DashboardLayout";
import { CourseCard } from "@/components/CourseCard";
import { useNavigate } from "react-router-dom";

const myAssignedCourses = [
  {
    id: "mathematics",
    title: "Calculus: Limits & Derivatives",
    subject: "Mathematics",
    progress: 72,
    lessons: 24,
    duration: "8h 30m",
    difficulty: "Intermediate" as const,
  },
  {
    id: "physics",
    title: "Understanding Physics",
    subject: "Physics",
    progress: 35,
    lessons: 18,
    duration: "12h",
    difficulty: "Advanced" as const,
  },
  {
    id: "chemistry",
    title: "Organic Chemistry Fundamentals",
    subject: "Chemistry",
    progress: 88,
    lessons: 16,
    duration: "6h",
    difficulty: "Beginner" as const,
  },
  {
    id: "biology",
    title: "Evolution & Genetics",
    subject: "Biology",
    progress: 12,
    lessons: 30,
    duration: "16h",
    difficulty: "Intermediate" as const,
  },
  {
    id: "computerscience",
    title: "Algorithms & Data Structures",
    subject: "Computer Science",
    progress: 5,
    lessons: 40,
    duration: "24h",
    difficulty: "Advanced" as const,
  },
  {
    id: "history",
    title: "World War II: Global Conflict",
    subject: "History",
    progress: 45,
    lessons: 22,
    duration: "14h",
    difficulty: "Intermediate" as const,
  }
];

export default function Courses() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto pb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Assigned Courses</h1>
          <p className="text-muted-foreground mt-1">Select a course to view its syllabus and continue learning.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {myAssignedCourses.map((course) => (
            <div key={course.id} onClick={() => navigate(`/courses/${course.id}`)} className="cursor-pointer transition-transform hover:-translate-y-1">
              <CourseCard {...course} />
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
