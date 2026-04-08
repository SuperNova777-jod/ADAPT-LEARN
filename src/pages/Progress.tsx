import { DashboardLayout } from "@/components/DashboardLayout";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Clock, Target, Award, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

// Mock Data
const performanceData = [
  { name: 'Week 1', Math: 60, Physics: 45, Chem: 55 },
  { name: 'Week 2', Math: 75, Physics: 50, Chem: 60 },
  { name: 'Week 3', Math: 82, Physics: 55, Chem: 75 },
  { name: 'Week 4', Math: 90, Physics: 60, Chem: 88 },
];

const auditLog = [
  { id: 1, date: "Today", subject: "Physics", topic: "Kinematics & Motion", score: "20/20", state: "Passed" },
  { id: 2, date: "Yesterday", subject: "Mathematics", topic: "Understanding Limits", score: "18/20", state: "Passed" },
  { id: 3, date: "3 Days Ago", subject: "Chemistry", topic: "Covalent Bonding", score: "8/20", state: "Failed" },
  { id: 4, date: "Last Week", subject: "Physics", topic: "Quantum Mechanics Intro", score: "15/20", state: "Passed" }
];

const courseProgress = [
  { subject: "Mathematics", completed: 75, total: 24 },
  { subject: "Chemistry", completed: 42, total: 16 },
  { subject: "Physics", completed: 15, total: 18 },
];

export default function Progress() {
  const navigate = useNavigate();
  // Generate random data for the creative heatmap (28 days)
  const heatMapData = Array.from({ length: 35 }, () => Math.floor(Math.random() * 4));

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto pb-12">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Learning Analytics</h1>
          <p className="text-muted-foreground mt-1">Deep-dive into your chronological performance and study velocity.</p>
        </div>

        {/* Macro Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="border border-border bg-card p-6 rounded-2xl shadow-sm flex items-center justify-between">
             <div>
               <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Total Hours Studied</p>
               <h3 className="text-3xl font-bold text-foreground">14.5<span className="text-lg text-muted-foreground font-normal ml-1">hrs</span></h3>
             </div>
             <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
               <Clock className="w-6 h-6 text-primary" />
             </div>
           </div>
           
           <div className="border border-border bg-card p-6 rounded-2xl shadow-sm flex items-center justify-between">
             <div>
               <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Average Accuracy</p>
               <h3 className="text-3xl font-bold text-foreground">84<span className="text-lg text-muted-foreground font-normal ml-1">%</span></h3>
             </div>
             <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
               <Target className="w-6 h-6 text-green-500" />
             </div>
           </div>

           <div className="border border-border bg-card p-6 rounded-2xl shadow-sm flex items-center justify-between">
             <div>
               <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Subtopics Conquered</p>
               <h3 className="text-3xl font-bold text-foreground">12<span className="text-lg text-muted-foreground font-normal ml-1">topics</span></h3>
             </div>
             <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center">
               <Award className="w-6 h-6 text-indigo-500" />
             </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Charts & Gamification Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* The Area Chart */}
            <div className="border border-border bg-card p-6 rounded-2xl shadow-sm">
              <h2 className="text-xl font-bold mb-6">Quiz Accuracy Timeline</h2>
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorMath" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorChem" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.2} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="Math" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorMath)" />
                    <Area type="monotone" dataKey="Chem" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorChem)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quiz Audit Log Data Table */}
            <div className="border border-border bg-card rounded-2xl shadow-sm overflow-hidden">
               <div className="p-6 border-b border-border bg-muted/20">
                 <h2 className="text-xl font-bold">Quiz Audit Log</h2>
                 <p className="text-sm text-muted-foreground mt-1">A timeline of your assessment history.</p>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm whitespace-nowrap">
                   <thead className="bg-muted/10 text-muted-foreground uppercase tracking-wider font-semibold text-xs border-b border-border">
                     <tr>
                       <th className="px-6 py-4">Date</th>
                       <th className="px-6 py-4">Subject & Topic</th>
                       <th className="px-6 py-4">Score</th>
                       <th className="px-6 py-4">Status</th>
                       <th className="px-6 py-4 text-right">Action</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-border">
                     {auditLog.map((log) => (
                       <tr key={log.id} className="hover:bg-muted/5 transition-colors">
                         <td className="px-6 py-4 text-muted-foreground">{log.date}</td>
                         <td className="px-6 py-4">
                           <div className="font-semibold text-foreground">{log.subject}</div>
                           <div className="text-muted-foreground text-xs">{log.topic}</div>
                         </td>
                         <td className="px-6 py-4 font-medium">{log.score}</td>
                         <td className="px-6 py-4">
                           <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${log.state === 'Passed' ? 'bg-green-500/15 text-green-600' : 'bg-destructive/15 text-destructive'}`}>
                             {log.state}
                           </span>
                         </td>
                         <td className="px-6 py-4 text-right">
                           <Dialog>
                             <DialogTrigger asChild>
                               <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                                  Review <ExternalLink className="w-3 h-3 ml-2" />
                               </Button>
                             </DialogTrigger>
                             <DialogContent className="max-w-2xl bg-card border-border shadow-2xl">
                               <DialogHeader>
                                 <DialogTitle className="text-2xl">Quiz Post-Mortem Analysis</DialogTitle>
                                 <DialogDescription>
                                   Detailed breakdown for <span className="font-bold text-foreground">{log.subject}</span> - {log.topic}
                                 </DialogDescription>
                               </DialogHeader>
                               <div className="space-y-6 py-4 text-left whitespace-normal">
                                 {log.state === "Passed" ? (
                                    <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-xl text-center">
                                      <h3 className="text-xl font-bold text-green-600 mb-2">Excellent Performance!</h3>
                                      <p className="text-green-700/80 dark:text-green-400">You scored {log.score} and demonstrated high mastery of {log.topic}. No critical remediation required.</p>
                                    </div>
                                 ) : (
                                    <>
                                       <div className="border border-destructive/20 bg-destructive/5 p-5 rounded-xl">
                                          <h4 className="font-bold text-destructive mb-3 flex items-center gap-2"><Target className="w-4 h-4" /> Missed Question 4</h4>
                                          <p className="text-foreground text-lg font-medium mb-4">Which of the following describes a covalent bond?</p>
                                          
                                          <div className="space-y-3">
                                            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg relative overflow-hidden">
                                              <div className="absolute top-0 left-0 w-1 h-full bg-destructive"></div>
                                              <span className="text-[10px] font-black text-destructive tracking-widest uppercase mb-1 block">Your Answer</span>
                                              <p className="text-destructive/90 font-medium">An electrostatic attraction between oppositely charged ions.</p>
                                            </div>
                                            <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg relative overflow-hidden">
                                              <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                                              <span className="text-[10px] font-black text-green-600 tracking-widest uppercase mb-1 block">Correct Answer</span>
                                              <p className="text-green-700 dark:text-green-400 font-medium">The sharing of electron pairs between atoms.</p>
                                            </div>
                                          </div>
                                       </div>
                                       
                                       <div className="p-5 bg-muted/30 border border-border/50 rounded-xl">
                                          <h4 className="font-bold flex items-center gap-2 mb-2"><Award className="w-4 h-4 text-primary" /> AI Guided Explanation:</h4>
                                          <p className="text-sm text-foreground/80 leading-relaxed">You confused ionic bonds with covalent bonds. Ionic bonds transfer electrons entirely (creating ions), while covalent bonds fundamentally <span className="font-bold text-primary">share</span> them to achieve stable dual electron configurations. Navigate to the Knowledge Gaps page to review this specific module.</p>
                                       </div>
                                    </>
                                 )}
                               </div>
                             </DialogContent>
                           </Dialog>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>

          </div>

          {/* Right Side Column */}
          <div className="space-y-8">
            
            {/* Gamified Study Velocity Heatmap */}
            <div className="border border-border bg-card p-6 rounded-2xl shadow-sm">
               <h2 className="text-lg font-bold mb-1">Study Velocity <span className="text-xl">⚡</span></h2>
               <p className="text-xs text-muted-foreground mb-6">Intensity of courses clicked and quizzes passed.</p>
               
               <div className="grid grid-cols-7 gap-2">
                 {heatMapData.map((intensity, i) => (
                   <div 
                     key={i} 
                     className={`aspect-square rounded-md transition-all hover:scale-110 cursor-pointer ${
                       intensity === 0 ? 'bg-muted border border-border/50' : 
                       intensity === 1 ? 'bg-primary/30 border border-primary/10' : 
                       intensity === 2 ? 'bg-primary/60 border border-primary/20 shadow-[0_0_8px_rgba(var(--primary),0.3)]' : 
                       'bg-primary border border-primary shadow-[0_0_12px_rgba(var(--primary),0.6)]'
                     }`}
                     title={`Activity Intensity: Level ${intensity}`}
                   />
                 ))}
               </div>
               <div className="flex items-center justify-between mt-4 text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                  <span>Less intensive</span>
                  <span>Extremely active</span>
               </div>
            </div>

            {/* Course Progress Breakdown */}
            <div className="border border-border bg-card p-6 rounded-2xl shadow-sm">
               <div className="flex items-center justify-between mb-6">
                 <h2 className="text-lg font-bold">Course Tracking</h2>
                 <Button variant="ghost" size="sm" className="h-8" onClick={() => navigate("/courses")}>View all</Button>
               </div>
               
               <div className="space-y-6">
                 {courseProgress.map((cp) => (
                    <div key={cp.subject} className="space-y-2 group cursor-pointer" onClick={() => navigate(`/courses/${cp.subject.toLowerCase()}`)}>
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold group-hover:text-primary transition-colors">{cp.subject}</h3>
                        <span className="text-xs text-muted-foreground tabular-nums">{cp.completed}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full border border-border/50 bg-muted/50 overflow-hidden relative">
                         <div 
                           className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-1000 ease-out" 
                           style={{ width: `${cp.completed}%` }} 
                         />
                      </div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest text-right">
                        {Math.floor((cp.completed / 100) * cp.total)} / {cp.total} Subtopics
                      </p>
                    </div>
                 ))}
               </div>
            </div>

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
