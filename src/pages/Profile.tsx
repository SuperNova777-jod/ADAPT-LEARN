import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LearningStyleChart } from "@/components/LearningStyleChart";
import { RecentActivity } from "@/components/RecentActivity";
import { LogOut, Save, BookOpen, Users } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [userName, setUserName] = useState("");
  const [regNo] = useState("2024CS001");
  const [school, setSchool] = useState("");

  const [tutorDegree, setTutorDegree] = useState("Ph.D in Education");
  const [tutorSpecialty, setTutorSpecialty] = useState("Mathematics");

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    const storedRole = localStorage.getItem("userRole");
    if (!storedName) {
      navigate("/login");
    } else {
      setUserName(storedName);
      setRole(storedRole || "student");
      setSchool(localStorage.getItem("userSchool") || "");
      setTutorDegree(localStorage.getItem("tutorDegree") || "Ph.D in Education");
      setTutorSpecialty(localStorage.getItem("tutorSpecialty") || "Mathematics");
    }
  }, [navigate]);

  const handleSave = () => {
    if (role === "student") {
      localStorage.setItem("userSchool", school);
    } else {
      localStorage.setItem("tutorDegree", tutorDegree);
      localStorage.setItem("tutorSpecialty", tutorSpecialty);
    }
    alert("Profile saved successfully!");
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const initials = userName.substring(0, 2).toUpperCase();

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8 pb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
          <p className="text-muted-foreground">Manage your credentials and view your {role === 'tutor' ? 'teaching' : 'learning'} activity.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar Area: Avatar and Quick Stats */}
          <div className="lg:col-span-1 space-y-6">
            <div className="border border-border rounded-2xl p-6 bg-card flex flex-col items-center text-center shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary/20 to-indigo-500/20 z-0"></div>
              
              <Avatar className="w-28 h-28 mb-4 ring-4 ring-background shadow-lg z-10 mt-6 cursor-not-allowed">
                <AvatarFallback className="gradient-primary text-primary-foreground text-3xl font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-bold z-10">{userName}</h2>
              <p className="text-muted-foreground capitalize font-medium mb-6 z-10 badge">{role}</p>
              
              <Button onClick={handleLogout} variant="destructive" className="w-full mt-2 font-semibold">
                <LogOut className="w-4 h-4 mr-2" /> Log Out
              </Button>
            </div>
            
            {role === "student" && (
              <div className="border border-border rounded-2xl p-6 bg-card shadow-sm space-y-4">
                <h3 className="font-heading font-bold text-lg mb-2">Performance Focus</h3>
                <div className="p-5 bg-muted/30 rounded-xl border border-border/50">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Daily Streak 🔥</p>
                  <p className="text-3xl font-bold text-primary">12 Days</p>
                </div>
                <div className="p-5 bg-muted/30 rounded-xl border border-border/50">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Active Courses</p>
                  <p className="text-3xl font-bold text-primary">3</p>
                </div>
              </div>
            )}

            {role === "tutor" && (
              <div className="border border-border rounded-2xl p-6 bg-card shadow-sm space-y-4">
                <h3 className="font-heading font-bold text-lg mb-2">Teaching Stats</h3>
                <div className="p-5 bg-muted/30 rounded-xl border border-border/50 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Total Students</p>
                    <p className="text-3xl font-bold text-primary">142</p>
                  </div>
                  <Users className="w-8 h-8 text-primary/20" />
                </div>
                <div className="p-5 bg-muted/30 rounded-xl border border-border/50 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Courses Created</p>
                    <p className="text-3xl font-bold text-primary">8</p>
                  </div>
                  <BookOpen className="w-8 h-8 text-primary/20" />
                </div>
              </div>
            )}
          </div>

          {/* Main Content Area: Forms and Charts */}
          <div className="lg:col-span-2 space-y-6">
            <div className="border border-border rounded-2xl p-6 bg-card shadow-sm space-y-6 relative">
              <h3 className="font-heading font-bold text-xl flex items-center gap-2">
                User Credentials
              </h3>
              
              {role === "student" ? (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Legal Name</Label>
                      <Input value={userName} disabled className="bg-muted/50 cursor-not-allowed font-medium" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Register Number</Label>
                      <Input value={regNo} disabled className="bg-muted/50 cursor-not-allowed font-medium" />
                      <p className="text-xs text-muted-foreground mt-1">Contact admin to change locked credentials.</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-semibold">Current School / University</Label>
                    <Input 
                      value={school} 
                      onChange={(e) => setSchool(e.target.value)} 
                      placeholder="E.g., Stanford University" 
                      className="focus:ring-primary/20 transition-all border-border"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Legal Name</Label>
                    <Input value={userName} disabled className="bg-muted/50 cursor-not-allowed font-medium" />
                    <p className="text-xs text-muted-foreground mt-1">Tutor identities require verified documentation to update.</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-semibold">Highest Degree</Label>
                    <Input 
                      value={tutorDegree} 
                      onChange={(e) => setTutorDegree(e.target.value)} 
                      placeholder="E.g., Ph.D in Computer Science" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-semibold">Primary Specialization</Label>
                    <Input 
                      value={tutorSpecialty} 
                      onChange={(e) => setTutorSpecialty(e.target.value)} 
                      placeholder="Mathematics, Physics, etc." 
                    />
                  </div>
                </div>
              )}

              <Button onClick={handleSave} className="w-full sm:w-auto gradient-primary shadow-lg shadow-primary/20">
                <Save className="w-4 h-4 mr-2" /> Save Profile Details
              </Button>
            </div>

            {role === "student" && (
              <>
                <div className="border border-border rounded-2xl p-6 bg-card shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-heading font-bold text-xl">Learning Style Analysis</h3>
                  </div>
                  <LearningStyleChart />
                </div>
                <div className="border border-border rounded-2xl p-6 bg-card shadow-sm">
                  <h3 className="font-heading font-bold text-xl mb-6">Recent Course Activity</h3>
                  <RecentActivity />
                </div>
              </>
            )}
            
            {role === "tutor" && (
               <div className="border border-border rounded-2xl p-6 bg-card shadow-sm outline-dashed outline-2 outline-muted-foreground/20 bg-muted/10 flex flex-col items-center justify-center py-12 text-center">
                 <BookOpen className="w-12 h-12 text-muted-foreground/50 mb-4" />
                 <h3 className="font-heading font-bold text-xl mb-2 text-muted-foreground">Manage Your Curriculum</h3>
                 <p className="max-w-md text-sm text-muted-foreground mb-6">Access the dashboard to view your students' profiles and create adaptive courses.</p>
                 <Button onClick={() => navigate('/')} variant="outline" className="border-border">Go to Dashboard</Button>
               </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
