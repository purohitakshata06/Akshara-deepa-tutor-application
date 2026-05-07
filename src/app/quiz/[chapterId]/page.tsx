'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Shell } from '@/components/Layout/Shell';
import { useAppStore } from '@/lib/store';
import { SYLLABUS_DATA } from '@/lib/syllabus-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Timer, ArrowLeft, Trophy, CheckCircle2, XCircle, ChevronRight, Loader2, Sparkles } from 'lucide-react';
import { generatePersonalizedQuiz } from '@/ai/flows/generate-personalized-quiz';
import { explainIncorrectAnswer } from '@/ai/flows/explain-incorrect-answer';
import Link from 'next/link';

interface Question {
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export default function QuizPage() {
  const { chapterId } = useParams() as { chapterId: string };
  const router = useRouter();
  const { updateQuizScore, toggleChapter, isLoaded } = useAppStore();
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [isLoading, setIsLoading] = useState(true);
  const [explanations, setExplanations] = useState<Record<number, string>>({});

  const subject = SYLLABUS_DATA.find(s => s.chapters.some(c => c.id === chapterId));
  const chapter = subject?.chapters.find(c => c.id === chapterId);

  useEffect(() => {
    async function fetchQuestions() {
      if (!chapter) return;
      try {
        const result = await generatePersonalizedQuiz({
          subject: subject?.title || 'Science',
          gradeLevel: '10th grade SSLC',
          weakAreas: [chapter.title],
          numberOfQuestions: 5
        });
        setQuestions(result.quiz);
      } catch (e) {
        console.error("Quiz gen failed", e);
      } finally {
        setIsLoading(false);
      }
    }
    fetchQuestions();
  }, [chapter, subject]);

  useEffect(() => {
    if (isLoading || isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish([]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isLoading, isFinished]);

  const handleNext = () => {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    setSelectedAnswer(null);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      handleFinish(newAnswers);
    }
  };

  const handleFinish = (finalAnswers: string[]) => {
    setIsFinished(true);
    let score = 0;
    questions.forEach((q, i) => {
      if (finalAnswers[i] === q.correctAnswer) score++;
    });
    const percentage = Math.round((score / questions.length) * 100);
    updateQuizScore(chapterId, percentage);
    if (percentage >= 80) {
      toggleChapter(chapterId);
    }
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = questions[currentIndex];

  if (isLoading) {
    return (
      <Shell>
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
          <Loader2 className="h-10 w-10 text-primary animate-spin" />
          <p className="text-muted-foreground font-medium">Generating your personalized SSLC mock quiz...</p>
        </div>
      </Shell>
    );
  }

  if (isFinished) {
    let scoreCount = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) scoreCount++;
    });
    const passed = scoreCount >= 4;

    return (
      <Shell>
        <div className="max-w-2xl mx-auto space-y-8">
          <Card className="glass-card overflow-hidden border-t-4 border-t-primary">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                 <Trophy className="h-10 w-10 text-primary" />
              </div>
              <CardTitle className="text-3xl font-headline">Quiz Completed!</CardTitle>
              <p className="text-muted-foreground">{chapter?.title}</p>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div className="flex justify-center gap-8 py-6 border-y">
                <div>
                   <div className="text-4xl font-bold text-primary">{scoreCount} / {questions.length}</div>
                   <div className="text-sm text-muted-foreground">Correct Answers</div>
                </div>
                <div>
                   <div className="text-4xl font-bold text-secondary">{Math.round((scoreCount / questions.length) * 100)}%</div>
                   <div className="text-sm text-muted-foreground">Final Score</div>
                </div>
              </div>
              
              <div className="bg-muted/30 p-4 rounded-xl text-left">
                <h4 className="font-bold flex items-center gap-2 mb-2">
                   {passed ? <CheckCircle2 className="text-green-600" /> : <Loader2 className="text-primary" />}
                   {passed ? 'Goal Achieved!' : 'Keep Practicing!'}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {passed 
                    ? "Great job! You've mastered this chapter. Move on to the next mission." 
                    : "You're getting there. Review your mistakes below to close your learning gaps."}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="flex-1" onClick={() => router.push('/syllabus')}>Continue Mission Map</Button>
                <Button variant="outline" className="flex-1" onClick={() => window.location.reload()}>Retake Quiz</Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Review Answers</h3>
            {questions.map((q, i) => {
              const isCorrect = answers[i] === q.correctAnswer;
              return (
                <Card key={i} className={`border-l-4 ${isCorrect ? 'border-l-green-500' : 'border-l-destructive'}`}>
                  <CardContent className="p-5 space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <p className="font-medium text-sm sm:text-base">{q.questionText}</p>
                      {isCorrect ? <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" /> : <XCircle className="h-5 w-5 text-destructive shrink-0" />}
                    </div>
                    <div className="grid gap-2 text-sm">
                      <div className={`p-2 rounded-lg ${isCorrect ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        <strong>Your Answer:</strong> {answers[i]}
                      </div>
                      {!isCorrect && (
                        <div className="p-2 rounded-lg bg-green-50 text-green-700">
                          <strong>Correct Answer:</strong> {q.correctAnswer}
                        </div>
                      )}
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground bg-primary/5 p-3 rounded-lg border border-primary/10">
                       <span className="font-bold text-primary flex items-center gap-1 mb-1"><Sparkles className="h-3 w-3" /> Smart Explanation:</span>
                       {q.explanation}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
             <Link href="/syllabus"><ArrowLeft className="h-4 w-4 mr-2" /> Exit Quiz</Link>
          </Button>
          <div className="flex items-center gap-2 font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
            <Timer className="h-4 w-4" />
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="space-y-2">
           <div className="flex justify-between text-sm font-medium">
             <span>Question {currentIndex + 1} of {questions.length}</span>
             <span>{Math.round(((currentIndex + 1) / questions.length) * 100)}% Complete</span>
           </div>
           <Progress value={((currentIndex + 1) / questions.length) * 100} className="h-2" />
        </div>

        <Card className="glass-card shadow-xl overflow-hidden">
          <CardHeader className="bg-primary/5 border-b">
            <CardTitle className="text-xl leading-relaxed font-headline">
              {currentQuestion.questionText}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <RadioGroup value={selectedAnswer || ''} onValueChange={setSelectedAnswer} className="grid gap-4">
              {currentQuestion.options.map((option, idx) => (
                <div key={idx} className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${selectedAnswer === option ? 'border-primary bg-primary/5' : 'border-transparent bg-muted/30 hover:bg-muted/50'}`}>
                  <RadioGroupItem value={option} id={`opt-${idx}`} className="border-primary" />
                  <Label htmlFor={`opt-${idx}`} className="flex-1 cursor-pointer font-medium text-base">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
          <CardFooter className="bg-muted/20 border-t p-6 flex justify-end">
            <Button 
              size="lg" 
              onClick={handleNext} 
              disabled={selectedAnswer === null}
              className="px-10"
            >
              {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </Shell>
  );
}