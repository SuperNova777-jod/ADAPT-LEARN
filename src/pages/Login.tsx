import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GraduationCap, Sparkles, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [performance, setPerformance] = useState("");
  const [role, setRole] = useState("student");
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "student" && !performance) {
      alert("Please select your academic standing.");
      return;
    }
    if (!userName.trim()) {
      alert("Please enter a username.");
      return;
    }
    // Set mock local storage context
    localStorage.setItem("userName", userName);
    localStorage.setItem("userRole", role);
    if (role === "student") {
      localStorage.setItem("userPerformance", performance);
    } else {
      localStorage.removeItem("userPerformance");
    }
    navigate("/");
  };

  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* Left sides: Spline / Image immersive section */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-primary/5">
        <div className="absolute inset-0 w-full h-full object-cover">
          <img 
            src="/immersive_learning.png" 
            alt="Immersive Learning" 
            className="absolute inset-0 w-full h-full object-cover rounded-r-[4rem] shadow-2xl opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/80 via-primary/60 to-transparent mix-blend-multiply rounded-r-[4rem]"></div>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="font-heading font-bold text-2xl text-white tracking-tight drop-shadow-md">
            AdaptLearn
          </span>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-5xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Unlock your full <br/> <span className="text-primary-foreground italic">potential.</span>
          </h1>
          <p className="text-lg text-white/90 mb-8 backdrop-blur-sm bg-black/20 p-5 rounded-2xl border border-white/20 shadow-xl">
            Join thousands of students tailoring their education journey. Experience immersive, happy, and dynamically adaptive learning.
          </p>
        </div>
      </div>

      {/* Right side: Form section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="mx-auto w-full max-w-md space-y-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-6 shadow-lg lg:hidden">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-3xl font-heading font-bold tracking-tight mb-2 flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              Welcome Back!
            </h2>
            <p className="text-muted-foreground">Sign in to continue your personalized journey.</p>
          </div>

          <Tabs defaultValue="student" className="w-full relative" onValueChange={setRole}>
            <TabsList className="grid w-full grid-cols-2 mb-8 h-12 p-1 border border-border shadow-sm rounded-xl bg-muted/40">
              <TabsTrigger value="student" className="text-sm font-semibold rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all">
                Student
              </TabsTrigger>
              <TabsTrigger value="tutor" className="text-sm font-semibold rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all">
                Tutor
              </TabsTrigger>
            </TabsList>
            
            <div className="mt-6">
              <TabsContent value="student" className="mt-0 outline-none animate-in fade-in slide-in-from-bottom-2 duration-300">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="s-username">Username</Label>
                      <Input id="s-username" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Enter your username" required className="h-12 bg-muted/50 border-transparent focus:bg-background transition-colors focus:ring-2 ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="s-reg">Register Number</Label>
                      <Input id="s-reg" placeholder="e.g. 2024CS001" required className="h-12 bg-muted/50 border-transparent focus:bg-background transition-colors focus:ring-2 ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="s-password">Password</Label>
                      <Input id="s-password" type="password" placeholder="••••••••" required className="h-12 bg-muted/50 border-transparent focus:bg-background transition-colors focus:ring-2 ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <Label>Current Academic Standing</Label>
                      <Select value={performance} onValueChange={setPerformance} required>
                        <SelectTrigger className="h-12 bg-muted/50 border-transparent focus:bg-background transition-colors focus:ring-2 ring-primary/20">
                          <SelectValue placeholder="Select your performance level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="topper">Topper (Top 10%)</SelectItem>
                          <SelectItem value="average">Average (Consistent)</SelectItem>
                          <SelectItem value="below-average">Below Average (Needs Focus)</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground mt-1">We use this strictly to adapt your initial difficulty curve.</p>
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/25 gradient-primary hover:opacity-90 transition-opacity">Student Sign In</Button>
                </form>
              </TabsContent>

              <TabsContent value="tutor" className="mt-0 outline-none animate-in fade-in slide-in-from-bottom-2 duration-300">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="t-username">Tutor Username</Label>
                      <Input id="t-username" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Enter your username" required className="h-12 bg-muted/50 border-transparent focus:bg-background transition-colors focus:ring-2 ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="t-password">Password</Label>
                      <Input id="t-password" type="password" placeholder="••••••••" required className="h-12 bg-muted/50 border-transparent focus:bg-background transition-colors focus:ring-2 ring-primary/20" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/25 border bg-card hover:bg-muted text-foreground transition-all flex items-center justify-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" /> Tutor Access
                  </Button>
                </form>
              </TabsContent>
            </div>
          </Tabs>

          <div className="text-center text-sm text-muted-foreground mt-8">
            Don't have an account? <a href="#" className="text-primary font-semibold hover:underline">Register here</a>
          </div>
        </div>
      </div>
    </div>
  );
}
