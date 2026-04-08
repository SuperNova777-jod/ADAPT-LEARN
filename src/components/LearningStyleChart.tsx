import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Headphones, BookOpenText, Hand } from "lucide-react";

const styles = [
  { name: "Visual", value: 75, icon: Eye, color: "bg-primary" },
  { name: "Auditory", value: 45, icon: Headphones, color: "bg-secondary" },
  { name: "Reading", value: 60, icon: BookOpenText, color: "bg-accent" },
  { name: "Kinesthetic", value: 85, icon: Hand, color: "bg-info" },
];

export function LearningStyleChart() {
  return (
    <Card className="glass-card">
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-base">Your Learning Style</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {styles.map((style) => (
          <div key={style.name} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <style.icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{style.name}</span>
              </div>
              <span className="text-xs font-bold text-muted-foreground">{style.value}%</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div
                className={`h-full rounded-full ${style.color} transition-all duration-700`}
                style={{ width: `${style.value}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
