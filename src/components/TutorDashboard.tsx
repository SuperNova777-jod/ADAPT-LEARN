import { useState, useEffect } from "react";
import { Users, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockStudents = [
  { id: 1, name: "Alice Johnson", reg: "2024CS002", standing: "Topper", streak: 14, lastActive: "2 hrs ago" },
  { id: 2, name: "Bob Smith", reg: "2024CS015", standing: "Average", streak: 5, lastActive: "1 day ago" },
  { id: 3, name: "Charlie Davis", reg: "2024CS042", standing: "Below Average", streak: 1, lastActive: "3 days ago" },
];

export function TutorDashboard() {
  const [userName, setUserName] = useState("Tutor");

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) setUserName(storedName);
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div>
        <h1 className="text-2xl md:text-3xl font-heading font-bold">
          Welcome back to the podium, <span className="text-primary">{userName}</span> 👨‍🏫
        </h1>
        <p className="text-muted-foreground mt-1">
          Here is an overview of your assigned students and their performance.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Button className="gradient-primary shadow-lg shadow-primary/20">
          <BookOpen className="w-4 h-4 mr-2" /> Add New Course
        </Button>
      </div>

      <div className="border border-border rounded-xl bg-card shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border bg-muted/30 flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          <h2 className="font-heading font-bold text-lg">My Students</h2>
        </div>
        <div className="divide-y divide-border">
          {mockStudents.map((s) => (
            <div key={s.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-muted/10 transition-colors gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg ring-2 ring-primary/20">
                  {s.name.substring(0,2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg">{s.name} <span className="text-xs font-normal text-muted-foreground ml-2">({s.reg})</span></h3>
                  <div className="flex items-center gap-3 text-xs mt-1 font-medium">
                    <span className={`px-2.5 py-1 rounded-md ${s.standing === 'Topper' ? 'bg-green-500/15 text-green-500' : s.standing === 'Average' ? 'bg-blue-500/15 text-blue-500' : 'bg-red-500/15 text-red-500'}`}>
                      {s.standing}
                    </span>
                    <span className="text-muted-foreground bg-muted px-2 py-1 rounded-md">Streak: {s.streak} days</span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10 self-start sm:self-auto group">
                View Profile <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
