import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface KnowledgeGapProps {
  topic: string;
  subject: string;
  mastery: number;
  recommended: string;
}

export function KnowledgeGapCard({ topic, subject, mastery, recommended }: KnowledgeGapProps) {
  const navigate = useNavigate();

  return (
    <Card className="glass-card hover:shadow-lg transition-all duration-300 border-l-4 border-l-warning">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <div>
              <p className="font-heading font-semibold text-sm">{topic}</p>
              <p className="text-xs text-muted-foreground">{subject}</p>
            </div>
          </div>
          <span className="text-xs font-bold text-warning">{mastery}%</span>
        </div>
        <Progress value={mastery} className="h-1 mb-3" />
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Recommended: <span className="text-foreground font-medium">{recommended}</span>
          </p>
          <Button variant="ghost" size="sm" className="h-7 text-xs text-primary hover:text-primary" onClick={() => navigate('/courses/' + subject.toLowerCase())}>
            Practice <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
