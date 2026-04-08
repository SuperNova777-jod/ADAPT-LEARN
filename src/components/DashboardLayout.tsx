import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Bell, Search, User, Book, LogOut, AlertTriangle, Activity, PlayCircle } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const [userName, setUserName] = useState<string | null>(null);
  const [performance, setPerformance] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  
  const allCourses = ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "History"];
  const filteredCourses = allCourses.filter(c => c.toLowerCase().includes(searchQuery.toLowerCase()));

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearch(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (!storedName) {
      navigate("/login");
    } else {
      setUserName(storedName);
      setPerformance(localStorage.getItem("userPerformance"));
      setRole(localStorage.getItem("userRole"));
    }
  }, [navigate]);

  if (!userName) return null; // Wait for redirect
  
  const initials = userName.substring(0, 2).toUpperCase();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center justify-between border-b bg-card px-4">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              <div ref={searchRef} className="hidden sm:flex items-center gap-2 bg-muted rounded-lg px-3 py-1.5 relative z-50">
                <Search className="w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  className="bg-transparent text-sm outline-none w-48 placeholder:text-muted-foreground"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearch(true);
                  }}
                  onFocus={() => setShowSearch(true)}
                />
                
                {showSearch && searchQuery && (
                  <div className="absolute top-full left-0 mt-2 w-full bg-card border border-border shadow-lg rounded-xl overflow-hidden z-50 py-1">
                    {filteredCourses.length > 0 ? (
                      filteredCourses.map(course => (
                        <div 
                          key={course} 
                          className="px-4 py-2.5 text-sm hover:bg-muted cursor-pointer transition-colors flex items-center gap-2"
                          onClick={() => {
                            navigate('/courses/' + course.toLowerCase().replace(' ', ''));
                            setShowSearch(false);
                            setSearchQuery("");
                          }}
                        >
                          <Book className="w-4 h-4 text-primary" /> {course}
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-4 text-sm text-muted-foreground text-center">No courses found matching keyword.</div>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="relative p-2 rounded-lg hover:bg-muted transition-colors outline-none ring-0">
                    <Bell className="w-4 h-4 text-muted-foreground" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive animate-pulse" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80 mt-2 p-2">
                  <DropdownMenuLabel className="font-bold text-lg">Notifications</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  
                  <DropdownMenuItem className="cursor-pointer flex flex-col items-start gap-1 p-3 rounded-lg hover:bg-muted/50 transition-colors" onClick={() => navigate('/quiz')}>
                     <div className="flex items-center gap-2 text-destructive"><AlertTriangle className="w-4 h-4"/> <span className="font-bold">Pending Quiz</span></div>
                     <p className="text-xs text-muted-foreground">You have a mandatory Mathematics adaptive test waiting for completion.</p>
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem className="cursor-pointer flex flex-col items-start gap-1 p-3 rounded-lg hover:bg-muted/50 transition-colors mt-1" onClick={() => navigate('/gaps')}>
                     <div className="flex items-center gap-2 text-amber-500"><Activity className="w-4 h-4"/> <span className="font-bold">Lagging Subject Detected</span></div>
                     <p className="text-xs text-muted-foreground">Your performance in Organic Chemistry is dropping. Review the gap clinic.</p>
                  </DropdownMenuItem>

                  <DropdownMenuItem className="cursor-pointer flex flex-col items-start gap-1 p-3 rounded-lg hover:bg-muted/50 transition-colors mt-1" onClick={() => navigate('/courses/physics')}>
                     <div className="flex items-center gap-2 text-primary"><PlayCircle className="w-4 h-4"/> <span className="font-bold">Daily Routine Checklist</span></div>
                     <p className="text-xs text-muted-foreground">Watch the customized 15-minute video lecture on Intro to Physics.</p>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <div className="flex items-center gap-3 border-l pl-4 border-border">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold leading-none">{userName}</p>
                  <p className="text-xs text-muted-foreground mt-1 capitalize">
                    {role === 'tutor' ? 'Tutor' : performance?.replace('-', ' ')}
                  </p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="outline-none rounded-full">
                      <Avatar className="w-8 h-8 ring-2 ring-primary/10 cursor-pointer hover:ring-primary/30 transition-all">
                        <AvatarFallback className="gradient-primary text-primary-foreground text-xs font-bold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 mt-2">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer" onClick={() => navigate('/profile')}>
                      <User className="mr-2 h-4 w-4" />
                      <span>View Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer" onClick={() => navigate('/courses')}>
                      <Book className="mr-2 h-4 w-4" />
                      <span>Courses</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive"
                      onClick={() => {
                        localStorage.clear();
                        navigate('/login');
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log Out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
