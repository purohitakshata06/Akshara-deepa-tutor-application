'use client';

import { Shell } from '@/components/Layout/Shell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Circle, Target, Calendar, Trophy, Flame, Plus } from 'lucide-react';
import { useState } from 'react';
import { Progress } from '@/components/ui/progress';

export default function GoalsPage() {
  const [goals, setGoals] = useState([
    { id: 1, title: 'Complete 1 Math Chapter', completed: true },
    { id: 2, title: 'Take a Daily Mock Quiz', completed: false },
    { id: 3, title: 'Review Social Gap Areas', completed: false },
  ]);

  const toggleGoal = (id: number) => {
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const completedCount = goals.filter(g => g.completed).length;
  const progress = Math.round((completedCount / goals.length) * 100);

  return (
    <Shell>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline text-primary">Daily Goals</h1>
            <p className="text-muted-foreground">Small steps lead to big successes.</p>
          </div>
          <Button className="rounded-full shadow-lg">
            <Plus className="h-4 w-4 mr-2" /> New Goal
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="bg-primary text-white overflow-hidden relative">
             <div className="absolute -right-4 -bottom-4 opacity-10">
                <Flame className="h-24 w-24" />
             </div>
             <CardContent className="p-6 space-y-2">
                <div className="text-sm font-medium text-primary-foreground/80">Current Streak</div>
                <div className="text-4xl font-bold">4 Days</div>
                <p className="text-xs text-primary-foreground/70">You're in the top 10% of rural students!</p>
             </CardContent>
          </Card>

          <Card className="bg-secondary text-white overflow-hidden relative">
             <div className="absolute -right-4 -bottom-4 opacity-10">
                <Trophy className="h-24 w-24" />
             </div>
             <CardContent className="p-6 space-y-2">
                <div className="text-sm font-medium text-white/80">Points Earned</div>
                <div className="text-4xl font-bold">1,250</div>
                <p className="text-xs text-white/70">Unlock more mock papers at 2,000 pts</p>
             </CardContent>
          </Card>

          <Card className="border-2 border-primary/20 bg-white">
             <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-2">
                <Calendar className="h-8 w-8 text-primary" />
                <div className="text-xl font-bold">Today</div>
                <div className="text-sm text-muted-foreground">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
             </CardContent>
          </Card>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-headline flex items-center gap-2">
                   <Target className="h-6 w-6 text-primary" />
                   Today's Missions
                </CardTitle>
                <CardDescription>Click to mark your progress for today</CardDescription>
              </div>
              <div className="text-right">
                 <div className="text-2xl font-bold text-primary">{progress}%</div>
                 <div className="text-xs text-muted-foreground">Completed</div>
              </div>
            </div>
            <Progress value={progress} className="h-2 mt-4" />
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            {goals.map((goal) => (
              <div 
                key={goal.id} 
                onClick={() => toggleGoal(goal.id)}
                className={`flex items-center gap-4 p-5 rounded-xl border-2 transition-all cursor-pointer ${goal.completed ? 'bg-green-50 border-green-200' : 'bg-white hover:border-primary/30 border-muted-foreground/10'}`}
              >
                {goal.completed ? (
                  <CheckCircle2 className="h-6 w-6 text-green-600 shrink-0" />
                ) : (
                  <Circle className="h-6 w-6 text-muted-foreground shrink-0" />
                )}
                <span className={`text-lg font-medium ${goal.completed ? 'text-green-800 line-through opacity-70' : 'text-foreground'}`}>
                  {goal.title}
                </span>
              </div>
            ))}
          </CardContent>
          <CardFooter className="bg-muted/30 border-t p-6">
            <p className="text-sm text-center w-full text-muted-foreground italic">
              "The secret of getting ahead is getting started."
            </p>
          </CardFooter>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
           <div className="p-4 rounded-xl border bg-white flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">1</div>
              <div>
                 <h4 className="font-bold">Math Focus</h4>
                 <p className="text-xs text-muted-foreground">Quadratic Equations needs review</p>
              </div>
           </div>
           <div className="p-4 rounded-xl border bg-white flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">2</div>
              <div>
                 <h4 className="font-bold">Science Focus</h4>
                 <p className="text-xs text-muted-foreground">3 chapters completed this week!</p>
              </div>
           </div>
        </div>
      </div>
    </Shell>
  );
}