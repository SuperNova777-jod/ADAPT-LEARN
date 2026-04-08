import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Quiz from "./pages/Quiz.tsx";
import Courses from "./pages/Courses.tsx";
import Progress from "./pages/Progress.tsx";
import KnowledgeGaps from "./pages/KnowledgeGaps.tsx";
import Rewards from "./pages/Rewards.tsx";
import Login from "./pages/Login.tsx";
import NotFound from "./pages/NotFound.tsx";
import Profile from "./pages/Profile.tsx";
import CourseSyllabus from "./pages/CourseSyllabus.tsx";
import LessonViewer from "./pages/LessonViewer.tsx";
import { ThemeProvider } from "./components/ThemeProvider.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="vite-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseSyllabus />} />
            <Route path="/courses/:courseId/:lessonId" element={<LessonViewer />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/gaps" element={<KnowledgeGaps />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/teacher-dashboard" element={<Index />} />
            <Route path="/profile" element={<Profile />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
