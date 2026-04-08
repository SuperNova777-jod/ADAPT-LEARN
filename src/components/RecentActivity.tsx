import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Brain, BookOpen, Trophy } from "lucide-react";

const activities = [
  {
    icon: CheckCircle2,
    text: "Completed 'Linear Algebra Basics'",
    time: "2 hours ago",
    color: "text-success",
  },
  {
    icon: Brain,
    text: "Adaptive quiz: Calculus — Score 85%",
    time: "5 hours ago",
    color: "text-primary",
  },
  {
    icon: BookOpen,
    text: "Started 'Organic Chemistry'",
    time: "Yesterday",
    color: "text-info",
  },
  {
    icon: Trophy,
    text: "Earned 'Fast Learner' badge",
    time: "2 days ago",
    color: "text-warning",
  },
];

export function RecentActivity() {
  return (
    <Card className="glass-card">
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-base">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className={`mt-0.5 ${activity.color}`}>
              <activity.icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{activity.text}</p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
