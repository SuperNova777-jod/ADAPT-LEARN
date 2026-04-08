import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, CheckCircle2, XCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const LESSON_DATA: Record<string, Record<string, any>> = {
  "physics": {
    "kinematics": {
      topicPrefix: "Kinematics & Motion",
      question: "If an autonomous car travels 100 meters in precisely 5 seconds at a constant velocity, what is its speed?",
      options: [{id: 'a', text: '50 m/s'}, {id: 'b', text: '20 m/s'}, {id: 'c', text: '500 m/s'}],
      correctAnswer: "b",
      explanationText: "v = d / t (100 / 5 = 20)."
    },
    // fallback
    "default": {
      topicPrefix: "Physics Module",
      question: "What is the standard unit of force?",
      options: [{id: 'a', text: 'Joule'}, {id: 'b', text: 'Newton'}, {id: 'c', text: 'Watt'}],
      correctAnswer: "b",
      explanationText: "Force is classically measured in Newtons (N)."
    }
  },
  "mathematics": {
    "default": {
      topicPrefix: "Calculus Module",
      question: "What is the derivative of x² ?",
      options: [{id: 'a', text: '2x'}, {id: 'b', text: 'x'}, {id: 'c', text: 'x³/3'}],
      correctAnswer: "a",
      explanationText: "Using the power rule: d/dx(xⁿ) = nx⁽ⁿ⁻¹⁾. Bring down the 2, subtract 1."
    }
  },
  "chemistry": {
    "default": {
      topicPrefix: "Chemistry Module",
      question: "How many valence electrons does a neutral Carbon atom have?",
      options: [{id: 'a', text: '2'}, {id: 'b', text: '4'}, {id: 'c', text: '6'}],
      correctAnswer: "b",
      explanationText: "Carbon is in Group 14 and has 4 valence electrons, allowing it to form 4 bonds."
    }
  }
};

export default function LessonViewer() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const courseData = LESSON_DATA[courseId || ""] || LESSON_DATA["physics"];
  const currentLesson = courseData[lessonId || ""] || courseData["default"] || courseData["kinematics"];

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    if (selectedAnswer === currentLesson.correctAnswer) {
      setIsCorrect(true);
    } else {
      setIsCorrect(false);
      setShowExplanation(true);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8 pb-12">
        <div className="inline-flex items-center gap-2 text-primary font-semibold mb-2 cursor-pointer hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-colors border border-primary/20 bg-primary/10" onClick={() => navigate(`/courses/${courseId}`)}>
          <ArrowLeft className="w-4 h-4" /> Back to Syllabus
        </div>

        {/* Video Player Section */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{currentLesson.topicPrefix}</h1>
          <p className="text-muted-foreground">Watch the AI interactive lesson carefully before taking the mandatory validation quiz.</p>
          
          <div className="relative w-full aspect-[16/7] md:aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-border group">
            <img 
              src="/ai_physics_tutor.png" 
              alt="AI Tutor Lesson" 
              className={`w-full h-full object-cover transition-opacity duration-700 ${isVideoPlaying ? 'opacity-100' : 'opacity-70'}`} 
            />
            
            {!isVideoPlaying ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
                <button 
                  onClick={() => setIsVideoPlaying(true)}
                  className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white shadow-[0_0_50px_rgba(var(--primary),0.8)] hover:scale-110 transition-transform cursor-pointer"
                >
                  <Play className="w-8 h-8 ml-1" fill="currentColor" />
                </button>
                <p className="text-white mt-4 font-semibold tracking-widest uppercase text-sm drop-shadow-md">Play AI Lesson</p>
              </div>
            ) : (
               <div className="absolute top-4 right-4 bg-red-600 animate-pulse text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                 LIVE
               </div>
            )}

            {/* Fake Transport controls */}
            <div className={`absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-center gap-4 transition-opacity duration-300 ${isVideoPlaying ? 'opacity-100' : 'opacity-0'}`}>
              <Play className="w-5 h-5 text-white cursor-pointer hover:text-primary" />
              <div className="flex-1 h-1.5 bg-white/20 rounded-full cursor-pointer relative">
                <div className="absolute top-0 left-0 h-full w-1/3 bg-primary rounded-full relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow" />
                </div>
              </div>
              <span className="text-white text-xs font-medium tabular-nums">04:15 / 12:30</span>
            </div>
          </div>
        </div>

        {/* Mandatory Quiz Section */}
        <div className="border border-border rounded-2xl bg-card shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 pb-6 border-b border-border">
             <div className="w-12 h-12 rounded-xl bg-accent text-accent-foreground flex items-center justify-center font-bold text-xl shadow-inner">Q</div>
             <div>
               <h2 className="text-xl font-bold">Mandatory Assessment</h2>
               <p className="text-sm text-muted-foreground mt-1">You must pass this situational problem to unlock the next module.</p>
             </div>
          </div>

          <div className="space-y-4">
             <h3 className="text-lg font-medium leading-relaxed max-w-3xl">
               {currentLesson.question}
             </h3>
             <RadioGroup disabled={quizSubmitted && isCorrect} value={selectedAnswer} onValueChange={setSelectedAnswer} className="space-y-3 mt-6 max-w-2xl">
               {currentLesson.options.map((opt: any) => (
                 <div key={opt.id} className={`flex items-center space-x-3 p-4 border rounded-xl transition-all ${selectedAnswer === opt.id ? 'border-primary bg-primary/5 ring-1 ring-primary/20' : 'border-border hover:bg-muted/30'}`}>
                   <RadioGroupItem value={opt.id} id={`r-${opt.id}`} />
                   <Label htmlFor={`r-${opt.id}`} className="flex-1 cursor-pointer text-base">{opt.text}</Label>
                 </div>
               ))}
             </RadioGroup>
          </div>

          <div className="pt-6">
            {!quizSubmitted || !isCorrect ? (
              <Button onClick={handleQuizSubmit} disabled={!selectedAnswer} className="w-full sm:w-auto px-8 gradient-primary h-12 shadow-lg shadow-primary/20 font-semibold text-base">
                Submit Validation
              </Button>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-green-500/10 border border-green-500/20 text-green-600 rounded-xl">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                     <CheckCircle2 className="w-6 h-6 text-green-600" />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg text-green-700 dark:text-green-400">Correct! Excellent deduction.</h4>
                     <p className="text-sm opacity-90 mt-1">{currentLesson.explanationText}</p>
                   </div>
                 </div>
                 <Button onClick={() => navigate(`/courses/${courseId}`)} className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto shadow-lg shadow-green-900/20">Continue Journey</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Explanation Dialog */}
      <Dialog open={showExplanation} onOpenChange={setShowExplanation}>
        <DialogContent className="max-w-2xl bg-card border-none shadow-2xl p-0 overflow-hidden">
          <div className="bg-destructive/10 p-6 border-b border-destructive/20">
            <DialogHeader>
              <div className="flex items-center gap-3 text-destructive mb-2">
                <XCircle className="w-7 h-7" />
                <DialogTitle className="text-2xl font-bold">Not quite right.</DialogTitle>
              </div>
              <DialogDescription className="text-base text-foreground/80 pt-1">
                {courseId === 'physics' && lessonId === 'kinematics' 
                  ? "It looks like you might have multiplied or used the wrong formula entirely. Don't worry, the AI has generated a visual breakdown for you:"
                  : "Here is your detailed explanation of the logic required to solve this:"
                }
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <div className="p-6 bg-muted/20">
            {courseId === 'physics' && lessonId === 'kinematics' ? (
              <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-border shadow-md mb-6">
                 <img src="/kinematics_explanation.png" alt="Kinematics Visual Explanation" className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="p-4 bg-card border border-border rounded-xl text-lg font-medium text-foreground mb-6">
                {currentLesson.explanationText}
              </div>
            )}

            <div className="flex justify-end gap-3">
               <Button variant="outline" onClick={() => setShowExplanation(false)} className="px-6">Try Again</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
