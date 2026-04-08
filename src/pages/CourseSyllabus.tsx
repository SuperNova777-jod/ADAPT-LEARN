import { DashboardLayout } from "@/components/DashboardLayout";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, PlayCircle, BookOpen } from "lucide-react";

// Mock Data targeting all subjects
const syllabusData = {
  "physics": {
    title: "Understanding Physics",
    description: "Master the fundamental forces of the universe with interactive AI sessions.",
    topics: [
      { id: "kinematics", title: "1. Kinematics & Motion", completed: false, duration: "45 mins" },
      { id: "dynamics", title: "2. Newton's Laws of Motion", completed: false, duration: "50 mins" },
      { id: "quantum", title: "3. Introduction to Quantum Mechanics", completed: false, duration: "1h 15m" },
    ]
  },
  "mathematics": {
    title: "Calculus: Limits & Derivatives",
    description: "Deep dive into the mathematics of continuous change.",
    topics: [
      { id: "limits", title: "1. Understanding Limits", completed: false, duration: "40 mins" },
      { id: "derivatives", title: "2. Power Rule & Chain Rule", completed: false, duration: "55 mins" },
      { id: "integration", title: "3. Antiderivatives", completed: false, duration: "1h 10m" },
    ]
  },
  "chemistry": {
    title: "Organic Chemistry Fundamentals",
    description: "The study of carbon-containing compounds and reactions.",
    topics: [
      { id: "bonding", title: "1. Covalent Bonding", completed: false, duration: "35 mins" },
      { id: "alkanes", title: "2. Alkanes & Cycloalkanes", completed: false, duration: "45 mins" },
      { id: "stereochem", title: "3. Stereochemistry", completed: false, duration: "1h" },
    ]
  },
  "biology": {
    title: "Evolution & Genetics",
    description: "The study of living organisms, their origins, and how genes encode life.",
    topics: [
      { id: "dna", title: "1. DNA Structure & Replication", completed: true, duration: "50 mins" },
      { id: "mendel", title: "2. Mendelian Genetics", completed: false, duration: "1h 10m" },
      { id: "evolution", title: "3. Natural Selection", completed: false, duration: "45 mins" },
    ]
  },
  "computerscience": {
    title: "Algorithms & Data Structures",
    description: "Core logic for processing and organizing data locally and over networks.",
    topics: [
      { id: "arrays", title: "1. Arrays & Hashmaps", completed: false, duration: "45 mins" },
      { id: "trees", title: "2. Binary Search Trees", completed: false, duration: "1h 30m" },
      { id: "graphs", title: "3. Graph Traversal Algorithms", completed: false, duration: "2h" },
    ]
  },
  "history": {
    title: "World War II: Global Conflict",
    description: "Historical analysis of the actors, theaters, and outcomes of the Second World War.",
    topics: [
      { id: "origins", title: "1. The Treaty of Versailles & Origins", completed: false, duration: "50 mins" },
      { id: "europe", title: "2. The European Theater", completed: false, duration: "1h 15m" },
      { id: "pacific", title: "3. The Pacific War", completed: false, duration: "1h 20m" },
    ]
  }
};

export default function CourseSyllabus() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  
  const course = syllabusData[(courseId as keyof typeof syllabusData)];

  if (!course) {
    return (
      <DashboardLayout>
        <div className="p-8 text-center flex flex-col items-center justify-center">
          <BookOpen className="w-12 h-12 text-muted-foreground/30 mb-4" />
          <h2 className="text-2xl font-bold">Course Details Unavailable</h2>
          <p className="text-muted-foreground mt-2 max-w-sm">Only the "Physics" course module has been actively mocked for this interactive syllabus demo.</p>
          <Button className="mt-6" onClick={() => navigate('/courses')}>Go Back to Courses</Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 pb-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-primary font-semibold mb-2 cursor-pointer hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors border border-primary/20 bg-primary/10" onClick={() => navigate('/courses')}>
            <BookOpen className="w-4 h-4" /> Back to My Courses
          </div>
          <h1 className="text-4xl font-heading font-bold">{course.title}</h1>
          <p className="text-lg text-muted-foreground">{course.description}</p>
        </div>

        <div className="border border-border rounded-2xl bg-card shadow-sm overflow-hidden">
          <div className="bg-muted/30 p-5 border-b border-border">
            <h2 className="font-bold text-xl">Course Modules</h2>
          </div>
          <div className="divide-y divide-border">
            {course.topics.map((topic) => (
              <div key={topic.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:bg-muted/5 transition-colors">
                <div className="flex items-center gap-4">
                  {topic.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                  ) : (
                    <Circle className="w-6 h-6 text-muted-foreground flex-shrink-0" />
                  )}
                  <div>
                    <h3 className="font-semibold text-lg hover:text-primary transition-colors cursor-pointer" onClick={() => navigate(`/courses/${courseId}/${topic.id}`)}>{topic.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">Estimated Time: {topic.duration}</p>
                  </div>
                </div>
                
                <Button 
                  onClick={() => navigate(`/courses/${courseId}/${topic.id}`)} 
                  className="sm:w-32 gradient-primary shadow-lg shadow-primary/20 group"
                >
                  <PlayCircle className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" /> Learn
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
