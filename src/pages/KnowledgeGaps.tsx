import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowRight, AlertTriangle, Activity, Calendar, Lightbulb, PlayCircle, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const impactData = [
  { name: 'Core GPA', Current: 2.8, Projected: 3.4 },
  { name: 'Chem Mastery', Current: 40, Projected: 85 },
  { name: 'Test Speed', Current: 60, Projected: 90 },
];

export default function KnowledgeGaps() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-10 pb-12">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">The Remediation Clinic</h1>
          <p className="text-muted-foreground mt-1 text-lg">Your personalized roadmap from knowledge gaps to total mastery.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
             
             {/* The Primary Gap Identity */}
             <div className="border border-destructive/20 bg-destructive/5 p-8 rounded-3xl shadow-sm relative overflow-hidden">
               <div className="absolute top-0 left-0 w-2 h-full bg-destructive"></div>
               <div className="flex flex-col sm:flex-row items-start gap-5">
                 <div className="p-3 bg-white dark:bg-background rounded-full shadow-sm border border-destructive/20">
                   <AlertTriangle className="w-8 h-8 text-destructive animate-pulse" />
                 </div>
                 <div>
                   <h2 className="text-2xl font-bold text-destructive mb-2">Critical Gap: Organic Chemistry Bonding</h2>
                   <p className="text-foreground/80 leading-relaxed font-medium">You have consistently struggled with multi-variable covalent bond quizzes. This heavily impacts your overall Chemistry GPA. Bridging this gap will mathematically stabilize your core curriculum.</p>
                 </div>
               </div>
             </div>

             {/* The Visual Bridge Map */}
             <div className="border border-border bg-card p-6 sm:p-8 rounded-3xl shadow-sm">
                <h3 className="text-xl font-bold mb-8 flex items-center gap-2"><Activity className="w-5 h-5 text-primary" /> Learning Pipeline Visualization</h3>
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-8 bg-muted/20 rounded-2xl border border-border/50">
                   <div className="flex flex-col items-center text-center w-full md:w-[140px] z-10 shrink-0">
                      <div className="w-20 h-20 rounded-full bg-background border-[3px] border-destructive flex items-center justify-center text-destructive text-xl font-black mb-4 shadow-[0_0_20px_rgba(255,0,0,0.15)] ring-4 ring-destructive/10">
                        40%
                      </div>
                      <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Current State</p>
                      <p className="text-xs text-muted-foreground opacity-80 mt-1 font-medium">At high risk of failure.</p>
                   </div>
                   
                   <div className="flex-1 flex flex-col items-center relative py-12 md:py-0 w-full md:min-w-[200px]">
                      <div className="hidden md:block absolute top-[40%] left-[-20px] right-[-20px] h-1.5 bg-gradient-to-r from-destructive via-primary to-green-500 opacity-40 rounded-full"></div>
                      <div className="md:hidden absolute left-1/2 top-0 h-full w-1.5 bg-gradient-to-b from-destructive via-primary to-green-500 -translate-x-1/2 opacity-40 rounded-full"></div>
                      
                      <div className="bg-background border-2 border-primary rounded-xl p-5 shadow-xl z-10 relative mt-4 md:mt-0 flex flex-col items-center md:-translate-y-2">
                         <span className="px-3 py-1 bg-primary/10 rounded-max text-[10px] font-black uppercase tracking-widest text-primary mb-3">Bridge Protocol</span>
                         <div className="space-y-3">
                           <div className="flex items-center gap-3 bg-muted/50 px-4 py-2 rounded-lg">
                             <PlayCircle className="w-4 h-4 text-primary" />
                             <span className="text-sm font-semibold whitespace-nowrap">Watch Core AI Lesson</span>
                           </div>
                           <div className="flex items-center gap-3 bg-muted/50 px-4 py-2 rounded-lg">
                             <CheckCircle className="w-4 h-4 text-primary" />
                             <span className="text-sm font-semibold whitespace-nowrap">Pass Adaptive Exam</span>
                           </div>
                         </div>
                      </div>
                   </div>

                   <div className="flex flex-col items-center text-center w-full md:w-[140px] z-10 shrink-0">
                      <div className="w-20 h-20 rounded-full bg-background border-[3px] border-green-500 flex items-center justify-center text-green-600 font-bold mb-4 shadow-[0_0_20px_rgba(0,255,0,0.15)] ring-4 ring-green-500/10">
                        <CheckCircle className="w-10 h-10" />
                      </div>
                      <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Target Goal</p>
                      <p className="text-xs text-muted-foreground opacity-80 mt-1 font-medium">85% Minimum Mastery.</p>
                   </div>
                </div>

                <Button onClick={() => navigate('/courses/chemistry')} className="w-full mt-8 h-14 text-lg font-bold gradient-primary shadow-lg shadow-primary/20 hover:scale-[1.01] transition-all">
                   Start Bridging Strategy
                   <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
             </div>

          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            
            {/* Predictive Before/After Charts */}
            <div className="border border-border bg-card p-6 rounded-3xl shadow-sm">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">Projected Impact Engine</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={impactData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
                    <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '12px' }} cursor={{fill: 'rgba(0,0,0,0.05)'}} />
                    <Bar dataKey="Current" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
                    <Bar dataKey="Projected" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                 <div className="flex items-center gap-2"><div className="w-3 h-3 bg-destructive rounded-sm"></div><span className="text-xs font-semibold uppercase text-muted-foreground">Current Status</span></div>
                 <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded-sm"></div><span className="text-xs font-semibold uppercase text-muted-foreground">Repaired Trajectory</span></div>
              </div>
            </div>

            {/* Micro Schedule */}
            <div className="border border-border bg-card p-6 rounded-3xl shadow-sm">
               <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Calendar className="w-5 h-5 text-indigo-500" /> Prescribed Schedule</h3>
               <div className="space-y-4">
                 <div className="flex items-center gap-4 bg-muted/30 p-3 rounded-xl border border-border/50">
                   <div className="w-12 h-12 bg-background shadow-sm border border-border rounded-xl flex flex-col items-center justify-center font-black text-sm text-foreground">
                     MON
                   </div>
                   <div>
                     <p className="font-semibold text-sm">20 Min Focus Session</p>
                     <p className="text-xs text-muted-foreground font-medium">AI Video Lecture Intake</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-4 bg-muted/30 p-3 rounded-xl border border-border/50">
                   <div className="w-12 h-12 bg-background shadow-sm border border-border rounded-xl flex flex-col items-center justify-center font-black text-sm text-foreground">
                     WED
                   </div>
                   <div>
                     <p className="font-semibold text-sm">15 Min Validation Loop</p>
                     <p className="text-xs text-muted-foreground font-medium">Adaptive Mandatory Exam</p>
                   </div>
                 </div>
               </div>
            </div>

            {/* Study Tips */}
            <div className="border border-border bg-card p-6 rounded-3xl shadow-sm bg-gradient-to-br from-indigo-500/5 to-purple-500/5 dark:from-indigo-500/10 dark:to-purple-500/10 border-indigo-500/20">
               <h3 className="text-lg font-bold mb-3 flex items-center gap-2"><Lightbulb className="w-5 h-5 text-amber-500" /> Insight from AI Tutor</h3>
               <p className="text-sm text-foreground leading-relaxed font-medium italic">
                 "You are confusing ionic bonds with covalent bonds. Remember the root word: Covalent means **"co-valent"** — they *share* valence electrons, usually established entirely between nonmetals."
               </p>
            </div>

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
