'use client';

import { Shell } from '@/components/Layout/Shell';
import { useAppStore } from '@/lib/store';
import { SYLLABUS_DATA } from '@/lib/syllabus-data';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlayCircle, CheckCircle, Info } from "lucide-react";
import Link from 'next/link';

export default function SyllabusPage() {
  const { state, toggleChapter, isLoaded } = useAppStore();

  if (!isLoaded) return null;

  return (
    <Shell>
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-headline text-primary">Mission Map</h1>
            <p className="text-muted-foreground">Track your journey through the SSLC syllabus.</p>
          </div>
          <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
            <span className="text-sm font-bold text-primary">{state.completedChapters.length} / 30 Chapters Mastered</span>
          </div>
        </div>

        <Accordion type="multiple" className="space-y-4">
          {SYLLABUS_DATA.map((subject) => {
            const completedInSubject = subject.chapters.filter(c => state.completedChapters.includes(c.id)).length;
            const progress = Math.round((completedInSubject / subject.chapters.length) * 100);

            return (
              <AccordionItem key={subject.id} value={subject.id} className="border bg-white rounded-xl px-4 py-1 overflow-hidden">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex flex-1 items-center justify-between pr-4 text-left">
                    <div className="flex items-center gap-4">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${subject.id === 'math' ? 'bg-blue-100 text-blue-600' : subject.id === 'science' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                         <Info className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-lg font-bold">{subject.title}</span>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
                          </div>
                          <span className="text-xs text-muted-foreground font-medium">{progress}%</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant={progress === 100 ? 'default' : 'secondary'} className="hidden sm:inline-flex">
                      {completedInSubject} / {subject.chapters.length} Done
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 pb-6 border-t">
                  <div className="grid gap-3">
                    {subject.chapters.map((chapter) => {
                      const isCompleted = state.completedChapters.includes(chapter.id);
                      const bestScore = state.quizScores[chapter.id];

                      return (
                        <div 
                          key={chapter.id} 
                          className={`flex items-center justify-between p-4 rounded-xl border transition-all ${isCompleted ? 'bg-primary/5 border-primary/20' : 'hover:border-primary/50 bg-muted/20'}`}
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex items-center" onClick={(e) => e.stopPropagation()}>
                              <Checkbox 
                                id={chapter.id} 
                                checked={isCompleted} 
                                onCheckedChange={() => toggleChapter(chapter.id)}
                                className="h-5 w-5 border-primary"
                              />
                            </div>
                            <div>
                              <label 
                                htmlFor={chapter.id} 
                                className={`text-sm font-bold cursor-pointer transition-colors ${isCompleted ? 'text-primary' : 'text-foreground'}`}
                              >
                                {chapter.title}
                              </label>
                              <p className="text-xs text-muted-foreground">{chapter.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {bestScore !== undefined && (
                               <Badge variant="outline" className={`hidden sm:flex ${bestScore >= 80 ? 'border-green-500 text-green-600' : 'border-orange-500 text-orange-600'}`}>
                                 Score: {bestScore}%
                               </Badge>
                            )}
                            <Button size="sm" variant={isCompleted ? "outline" : "default"} asChild>
                              <Link href={`/quiz/${chapter.id}`} className="flex items-center gap-2">
                                {isCompleted ? <CheckCircle className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
                                <span className="hidden xs:inline">{isCompleted ? 'Retake Quiz' : 'Take Quiz'}</span>
                              </Link>
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </Shell>
  );
}