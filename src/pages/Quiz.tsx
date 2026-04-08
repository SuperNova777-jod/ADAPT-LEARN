import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Brain, Target, LineChart, AlertCircle, CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// The master quiz testing multiple formats
const MASTER_QUIZ = [
  {
    id: 1,
    subject: "Physics",
    type: "mcq",
    question: "Which of the following describes Newton's Third Law?",
    options: [
      { id: "a", text: "F = ma" },
      { id: "b", text: "Every action has an equal and opposite reaction." },
      { id: "c", text: "Energy cannot be created or destroyed." }
    ],
    correctAnswer: "b",
    explanation: "Newton's Third Law states that for every action, there is an equal and opposite reaction."
  },
  {
    id: 2,
    subject: "Chemistry",
    type: "short",
    question: "What is the chemical symbol for Gold?",
    correctAnswer: "Au",
    explanation: "The chemical symbol for Gold is 'Au', derived from the Latin word 'Aurum'."
  },
  {
    id: 3,
    subject: "Mathematics",
    type: "essay",
    question: "Explain in detail the fundamental difference between differentiation and integration.",
    keywords: ["rate", "change", "area", "curve", "reverse", "opposite"],
    explanation: "Differentiation measures the rate of change of a function at a specific point (the slope), whereas integration calculates the total accumulated area under a curve. They are inverse operations of each other."
  }
];

export default function Quiz() {
  const [phase, setPhase] = useState<"dashboard" | "playing" | "results">("dashboard");
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    setPhase("playing");
    setCurrentQIndex(0);
    setAnswers({});
    setScore(0);
  };

  const currentQ = MASTER_QUIZ[currentQIndex];

  const handleNext = () => {
    if (currentQIndex < MASTER_QUIZ.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      calculateScore();
      setPhase("results");
    }
  };

  const calculateScore = () => {
    let s = 0;
    MASTER_QUIZ.forEach((q) => {
      const userAns = answers[q.id]?.toLowerCase().trim() || "";
      if (q.type === "mcq") {
        if (userAns === q.correctAnswer) s++;
      } else if (q.type === "short") {
        if (userAns === q.correctAnswer?.toLowerCase()) s++;
      } else if (q.type === "essay") {
        const foundKeywords = q.keywords?.filter(kw => userAns.includes(kw)).length || 0;
        if (foundKeywords >= 2) s++; // Give point if they used at least 2 keywords
      }
    });
    setScore(s);
  };

  // Render DASHBOARD
  if (phase === "dashboard") {
    return (
      <DashboardLayout>
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Adaptive Quiz Engine</h1>
            <p className="text-muted-foreground mt-1">Our AI has analyzed your recent learning velocity. Here are your recommendations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="border border-border bg-card p-6 rounded-2xl shadow-sm">
               <div className="flex items-center gap-3 text-destructive mb-4">
                 <Target className="w-6 h-6" />
                 <h2 className="text-xl font-bold text-foreground">Weakest Areas</h2>
               </div>
               <div className="space-y-4">
                 <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl">
                   <h3 className="font-bold text-destructive">Physics: Mechanics</h3>
                   <p className="text-sm text-foreground/80 mt-1">Mastery decaying. Last quiz score was 60%. Highly recommended to practice.</p>
                 </div>
                 <div className="p-4 bg-muted rounded-xl">
                   <h3 className="font-bold text-foreground">Chemistry: Bonding</h3>
                   <p className="text-sm text-muted-foreground mt-1">Incomplete syllabus. 0% mastery.</p>
                 </div>
               </div>
             </div>

             <div className="border border-border bg-card p-6 rounded-2xl shadow-sm">
               <div className="flex items-center gap-3 text-primary mb-4">
                 <LineChart className="w-6 h-6" />
                 <h2 className="text-xl font-bold text-foreground">Prime for Practice</h2>
               </div>
               <div className="space-y-4">
                 <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl">
                   <h3 className="font-bold text-primary">Mathematics: Calculus</h3>
                   <p className="text-sm text-foreground/80 mt-1">You're on a streak! Lock this knowledge into long-term memory.</p>
                 </div>
               </div>
               
               <div className="mt-8 flex justify-end">
                  <Button onClick={startQuiz} className="gradient-primary w-full shadow-lg shadow-primary/20 h-14 text-lg font-semibold cursor-pointer z-50 pointer-events-auto">
                     <Brain className="w-5 h-5 mr-2" /> Start Optimal Mixed Exam
                  </Button>
               </div>
             </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Render PLAYING
  if (phase === "playing") {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto space-y-6 pb-12 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{currentQ.subject} Module</h2>
            <span className="font-bold bg-muted px-4 py-1.5 rounded-full">Question {currentQIndex + 1} of {MASTER_QUIZ.length}</span>
          </div>

          <div className="border border-border bg-card shadow-sm rounded-2xl p-6 sm:p-8 space-y-8 relative overflow-hidden">
             {/* Progress Bar */}
             <div className="absolute top-0 left-0 h-1 bg-border w-full">
               <div className="h-full bg-primary transition-all duration-300" style={{ width: `${((currentQIndex) / MASTER_QUIZ.length) * 100}%` }}></div>
             </div>

             <h3 className="text-2xl font-semibold leading-relaxed mt-2">{currentQ.question}</h3>

             {currentQ.type === "mcq" && (
                <RadioGroup value={answers[currentQ.id] || ""} onValueChange={(val) => setAnswers({...answers, [currentQ.id]: val})} className="space-y-4">
                  {currentQ.options?.map((opt) => (
                    <div key={opt.id} className={`flex items-center space-x-3 p-5 border rounded-xl transition-all cursor-pointer ${answers[currentQ.id] === opt.id ? 'border-primary bg-primary/5 ring-1 ring-primary/20' : 'border-border hover:bg-muted/30'}`}>
                      <RadioGroupItem value={opt.id} id={`opt-${opt.id}`} />
                      <Label htmlFor={`opt-${opt.id}`} className="flex-1 cursor-pointer text-base">{opt.text}</Label>
                    </div>
                  ))}
                </RadioGroup>
             )}

             {currentQ.type === "short" && (
                <div className="space-y-2">
                  <Label>One Line Answer</Label>
                  <Input 
                    placeholder="Type your exact answer here..." 
                    value={answers[currentQ.id] || ""} 
                    onChange={(e) => setAnswers({...answers, [currentQ.id]: e.target.value})}
                    className="h-14 text-lg border-primary/20 focus:border-primary focus:ring-primary/20"
                  />
                </div>
             )}

             {currentQ.type === "essay" && (
                <div className="space-y-2">
                  <Label>Detailed Essay Breakdown</Label>
                  <Textarea 
                    placeholder="Write a comprehensive explanation. The AI will evaluate your critical keywords..." 
                    value={answers[currentQ.id] || ""} 
                    onChange={(e) => setAnswers({...answers, [currentQ.id]: e.target.value})}
                    className="min-h-[200px] text-base resize-none border-primary/20 focus:border-primary focus:ring-primary/20"
                  />
                  <p className="text-xs text-muted-foreground text-right">{answers[currentQ.id]?.length || 0} characters</p>
                </div>
             )}
          </div>

          <div className="flex justify-end pt-4">
            <Button onClick={handleNext} disabled={!answers[currentQ.id]} className="px-8 h-12 text-base font-semibold group z-50 pointer-events-auto">
              {currentQIndex === MASTER_QUIZ.length - 1 ? "Submit Exam" : "Next Question"} 
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Render RESULTS
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 pb-12 pt-6">
         <div className="text-center p-8 border border-border bg-card rounded-3xl shadow-sm mb-8 relative overflow-hidden">
           <div className={`absolute -inset-1 bg-gradient-to-r ${score === MASTER_QUIZ.length ? 'from-green-500/20 to-emerald-500/20' : 'from-primary/20 to-indigo-500/20'} blur-xl z-0`}></div>
           <div className="relative z-10">
             <h1 className="text-4xl font-bold font-heading mb-3">Exam Completed</h1>
             <p className="text-lg text-muted-foreground">You scored <span className="font-bold text-foreground">{score} out of {MASTER_QUIZ.length}</span></p>
           </div>
         </div>

         <h2 className="text-2xl font-bold font-heading">AI Evaluation & Explanations</h2>
         <div className="space-y-6">
           {MASTER_QUIZ.map((q) => {
             const userAns = answers[q.id]?.toLowerCase().trim() || "";
             let isCorrect = false;

             if (q.type === "mcq" && userAns === q.correctAnswer) isCorrect = true;
             if (q.type === "short" && userAns === q.correctAnswer?.toLowerCase()) isCorrect = true;
             if (q.type === "essay") {
               const foundKeywords = q.keywords?.filter(kw => userAns.includes(kw)).length || 0;
               if (foundKeywords >= 2) isCorrect = true;
             }

             return (
               <div key={q.id} className={`border rounded-2xl p-6 ${isCorrect ? 'border-green-500/30 bg-green-500/5' : 'border-destructive/30 bg-destructive/5'}`}>
                 <div className="flex items-start gap-4">
                   {isCorrect ? (
                     <CheckCircle2 className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                   ) : (
                     <AlertCircle className="w-6 h-6 text-destructive mt-1 flex-shrink-0" />
                   )}
                   <div className="space-y-2 flex-1">
                     <div className="flex items-center gap-2">
                       <span className="text-xs uppercase tracking-wider font-bold opacity-70 border px-2 rounded">{q.type}</span>
                       <span className="text-sm font-semibold opacity-70">{q.subject}</span>
                     </div>
                     <h3 className="font-bold text-lg">{q.question}</h3>
                     <div className="p-4 rounded-xl bg-background border shadow-inner">
                       <p className="text-sm font-bold mb-1 opacity-70">Your Answer:</p>
                       <p className="font-medium text-muted-foreground">
                         {q.type === 'mcq' 
                           ? q.options?.find(o => o.id === answers[q.id])?.text 
                           : answers[q.id] || "No answer provided"}
                       </p>
                     </div>
                     {!isCorrect && (
                       <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/10 mt-4 text-sm leading-relaxed">
                         <span className="font-bold text-destructive block mb-1">AI Explanation:</span>
                         <span className="text-destructive/90">{q.explanation}</span>
                       </div>
                     )}
                   </div>
                 </div>
               </div>
             )
           })}
         </div>

         <div className="flex justify-center pt-8">
           <Button onClick={() => setPhase("dashboard")} className="h-14 px-8 text-lg font-semibold gradient-primary cursor-pointer z-50 pointer-events-auto">
              <RotateCcw className="w-5 h-5 mr-2" /> Return to Dashboard to Retake
           </Button>
         </div>
      </div>
    </DashboardLayout>
  );
}
