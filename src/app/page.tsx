'use client';

import { Shell } from '@/components/Layout/Shell';
import { ProgressOverview } from '@/components/Dashboard/ProgressOverview';
import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, AlertCircle, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { state, isLoaded } = useAppStore();

  if (!isLoaded) return null;

  return (
    <Shell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-headline tracking-tight text-primary">Namaste, Student!</h1>
          <p className="text-muted-foreground">Ready to continue your SSLC mission?</p>
        </div>

        <ProgressOverview state={state} />

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                <CardTitle>Next Mission</CardTitle>
              </div>
              <CardDescription>Continue where you left off</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white p-4 rounded-xl border shadow-sm">
                <h3 className="font-bold">Mathematics</h3>
                <p className="text-sm text-muted-foreground">Chapter 3: Pair of Linear Equations</p>
              </div>
              <Button asChild className="w-full">
                <Link href="/syllabus">
                  Continue Learning <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                <CardTitle className="text-foreground">Gap Areas identified</CardTitle>
              </div>
              <CardDescription>Topics needing extra attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                 <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-destructive" />
                    <span className="text-sm font-medium">Electricity (Science)</span>
                 </div>
                 <span className="text-xs font-bold text-destructive">Score: 40%</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                 <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-destructive" />
                    <span className="text-sm font-medium">Advent of Europeans (Social)</span>
                 </div>
                 <span className="text-xs font-bold text-destructive">Score: 20%</span>
              </div>
              <Button variant="outline" asChild className="w-full mt-2">
                <Link href="/analysis">View Full Strength Map</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-2xl bg-secondary/10 p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-secondary/20">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-secondary flex items-center gap-2">
              <BookOpen className="h-6 w-6" />
              Daily Study Quote
            </h2>
            <p className="text-lg italic text-muted-foreground">
              "Education is the most powerful weapon which you can use to change the world."
            </p>
          </div>
          <div className="shrink-0">
             <div className="h-24 w-24 rounded-full border-4 border-secondary/30 flex items-center justify-center bg-white shadow-xl rotate-3">
                <span className="text-sm font-bold text-center leading-tight">Focus<br/>Mode</span>
             </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}