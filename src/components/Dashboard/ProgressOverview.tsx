'use client';

import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SYLLABUS_DATA } from "@/lib/syllabus-data";
import { ProgressState } from "@/lib/store";
import { Trophy, BookCheck, Flame } from "lucide-react";

export function ProgressOverview({ state }: { state: ProgressState }) {
  const totalChapters = SYLLABUS_DATA.reduce((acc, sub) => acc + sub.chapters.length, 0);
  const completedCount = state.completedChapters.length;
  const progressPercentage = Math.round((completedCount / totalChapters) * 100);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="glass-card">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Chapter Mastery</CardTitle>
          <BookCheck className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{completedCount} / {totalChapters}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Chapters completed
          </p>
          <Progress value={progressPercentage} className="h-2 mt-4" />
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Average Score</CardTitle>
          <Trophy className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {Object.values(state.quizScores).length > 0
              ? Math.round(Object.values(state.quizScores).reduce((a, b) => a + b, 0) / Object.values(state.quizScores).length)
              : 0}%
          </div>
          <p className="text-xs text-muted-foreground mt-1">Across all quizzes</p>
          <div className="flex gap-1 mt-4">
             {Array.from({length: 5}).map((_, i) => (
                <div key={i} className={`h-2 flex-1 rounded-full ${i < 3 ? 'bg-primary' : 'bg-muted'}`} />
             ))}
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Daily Streak</CardTitle>
          <Flame className="h-4 w-4 text-orange-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">4 Days</div>
          <p className="text-xs text-muted-foreground mt-1">Consistency is key!</p>
          <div className="flex items-center gap-2 mt-4">
            <span className="text-xs font-semibold px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Good Progress</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}