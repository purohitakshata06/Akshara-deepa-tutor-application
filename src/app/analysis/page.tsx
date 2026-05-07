'use client';

import React, { useMemo } from 'react';
import { Shell } from '@/components/Layout/Shell';
import { useAppStore } from '@/lib/store';
import { SYLLABUS_DATA } from '@/lib/syllabus-data';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Brain, TrendingUp, AlertCircle, ArrowRight, Lightbulb } from 'lucide-react';
import Link from 'next/link';

export default function AnalysisPage() {
  const { state, isLoaded } = useAppStore();

  const chartData = useMemo(() => {
    return SYLLABUS_DATA.map(sub => {
      const subChapters = sub.chapters.map(c => c.id);
      const scores = subChapters.map(id => state.quizScores[id] || 0);
      const avgScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
      
      return {
        subject: sub.title,
        mastery: Math.round(avgScore),
        fullMark: 100,
      };
    });
  }, [state.quizScores]);

  const weakAreas = useMemo(() => {
    const list: { title: string; score: number; subject: string; id: string }[] = [];
    SYLLABUS_DATA.forEach(sub => {
      sub.chapters.forEach(chap => {
        const score = state.quizScores[chap.id];
        if (score !== undefined && score < 60) {
          list.push({ title: chap.title, score, subject: sub.title, id: chap.id });
        }
      });
    });
    return list.sort((a, b) => a.score - b.score).slice(0, 3);
  }, [state.quizScores]);

  if (!isLoaded) return null;

  return (
    <Shell>
      <div className="space-y-8 max-w-5xl mx-auto">
        <div>
          <h1 className="text-3xl font-headline text-primary">Strength Map</h1>
          <p className="text-muted-foreground">A visual representation of your knowledge mastery.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-3 glass-card overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                Mastery Visualization
              </CardTitle>
              <CardDescription>Your performance across SSLC subjects</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] flex items-center justify-center p-0 sm:p-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Mastery"
                    dataKey="mastery"
                    stroke="#245BDB"
                    fill="#245BDB"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="lg:col-span-2 space-y-6">
            <Card className="border-l-4 border-l-secondary">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-secondary" />
                  Progress Velocity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold">12%</span>
                    <span className="text-sm text-green-600 font-bold mb-1">+4% this week</span>
                 </div>
                 <p className="text-sm text-muted-foreground">
                   Your learning speed is increasing. Keep completing daily missions to stay on track for the final exams.
                 </p>
                 <div className="flex gap-2">
                    {Array.from({length: 7}).map((_, i) => (
                       <div key={i} className={`h-8 flex-1 rounded-sm ${i < 5 ? 'bg-secondary' : 'bg-muted'}`} />
                    ))}
                 </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-destructive">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-destructive" />
                  Critical Gap Areas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {weakAreas.length > 0 ? weakAreas.map((area, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-red-50 border border-red-100">
                    <div className="text-sm">
                      <div className="font-bold text-red-900">{area.title}</div>
                      <div className="text-xs text-red-700">{area.subject}</div>
                    </div>
                    <Badge variant="destructive">{area.score}%</Badge>
                  </div>
                )) : (
                  <p className="text-sm text-muted-foreground">No critical gaps identified yet. Take more quizzes!</p>
                )}
                <Button variant="outline" className="w-full mt-2 group" asChild>
                  <Link href="/syllabus">
                    Practice Weak Areas <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="bg-primary p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Lightbulb className="h-32 w-32" />
          </div>
          <div className="relative z-10 max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
               <Brain className="h-6 w-6" />
               AI Learning Insights
            </h2>
            <p className="text-primary-foreground/90 leading-relaxed">
              Based on your pattern, you excel at <strong>Mathematical logic</strong> but tend to struggle with <strong>Biological diagrams</strong>. 
              We recommend spending 15 minutes daily on Science visual concepts to balance your Strength Map.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
               <Badge className="bg-white/20 hover:bg-white/30 border-none text-white">Logic Expert</Badge>
               <Badge className="bg-white/20 hover:bg-white/30 border-none text-white">Focus: Science</Badge>
               <Badge className="bg-white/20 hover:bg-white/30 border-none text-white">Daily Goal: Consistent</Badge>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}