import { useEffect, useState } from "react";
import {
  Flame,
  Target,
  Clock,
  TrendingUp,
} from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { StatsCard } from "@/components/StatsCard";
import { CourseCard } from "@/components/CourseCard";
import { KnowledgeGapCard } from "@/components/KnowledgeGapCard";
import { LearningStyleChart } from "@/components/LearningStyleChart";
import { RecentActivity } from "@/components/RecentActivity";
import { useNavigate } from "react-router-dom";

const stats = [
  {
    title: "Learning Streak",
    value: "12 days",
    subtitle: "Personal best!",
    icon: Flame,
    trend: { value: "3 days", positive: true },
  },
  {
    title: "Mastery Score",
    value: "78%",
    subtitle: "Across all courses",
    icon: Target,
    trend: { value: "5%", positive: true },
  },
  {
    title: "Study Time",
    value: "4.2h",
    subtitle: "Today",
    icon: Clock,
    trend: { value: "0.8h", positive: true },
  },
  {
    title: "Improvement",
    value: "+15%",
    subtitle: "This week",
    icon: TrendingUp,
    trend: { value: "15%", positive: true },
  },
];

const courses = [
  {
    title: "Calculus: Limits & Derivatives",
    subject: "Mathematics",
    progress: 72,
    lessons: 24,
    duration: "8h 30m",
    difficulty: "Intermediate" as const,
  },
  {
    title: "Introduction to Quantum Physics",
    subject: "Physics",
    progress: 35,
    lessons: 18,
    duration: "12h",
    difficulty: "Advanced" as const,
  },
  {
    title: "Organic Chemistry Fundamentals",
    subject: "Chemistry",
    progress: 88,
    lessons: 16,
    duration: "6h",
    difficulty: "Beginner" as const,
  },
];

const gaps = [
  {
    topic: "Integration by Parts",
    subject: "Calculus",
    mastery: 28,
    recommended: "Video tutorial + practice",
  },
  {
    topic: "Wave-Particle Duality",
    subject: "Physics",
    mastery: 40,
    recommended: "Interactive simulation",
  },
  {
    topic: "Stereochemistry",
    subject: "Chemistry",
    mastery: 52,
    recommended: "3D model exercises",
  },
];

import { TutorDashboard } from "@/components/TutorDashboard";

const Index = () => {
  const [userName, setUserName] = useState("Student");
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    const storedRole = localStorage.getItem("userRole");
    if (storedName) setUserName(storedName);
    if (storedRole) setRole(storedRole);
  }, []);

  return (
    <DashboardLayout>
      {role === 'tutor' ? (
        <TutorDashboard />
      ) : (
        <div className="space-y-6 max-w-7xl mx-auto">
        {/* Welcome */}
        <div>
          <h1 className="text-2xl md:text-3xl font-heading font-bold">
            Welcome back, <span className="text-primary">{userName}</span> 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Your learning path is adapting — here's your personalized overview.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <StatsCard key={s.title} {...s} />
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Courses — 2 cols */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-lg">Active Courses</h2>
              <button className="text-sm text-primary font-medium hover:underline" onClick={() => navigate('/courses')}>
                View all
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {courses.map((c) => (
                <div key={c.title} onClick={() => navigate('/courses/' + c.subject.toLowerCase())} className="cursor-pointer transition-transform hover:-translate-y-1">
                  <CourseCard {...c} />
                </div>
              ))}
            </div>
          </div>

          {/* Learning Style — 1 col */}
          <div>
            <LearningStyleChart />
          </div>
        </div>

        {/* Knowledge Gaps + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-lg">Knowledge Gaps</h2>
              <button className="text-sm text-primary font-medium hover:underline" onClick={() => navigate('/gaps')}>
                See all gaps
              </button>
            </div>
            <div className="space-y-3">
              {gaps.map((g) => (
                <KnowledgeGapCard key={g.topic} {...g} />
              ))}
            </div>
          </div>

          <div>
            <RecentActivity />
          </div>
        </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Index;
