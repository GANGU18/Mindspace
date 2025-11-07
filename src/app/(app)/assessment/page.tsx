'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { assessmentQuestions } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb } from 'lucide-react';
import Link from 'next/link';

type Scores = {
  [key: string]: number;
};

export default function AssessmentPage() {
  const [scores, setScores] = useState<Scores>({});
  const [totalScore, setTotalScore] = useState<number | null>(null);

  const handleValueChange = (questionId: string, value: string) => {
    setScores((prev) => ({ ...prev, [questionId]: parseInt(value, 10) }));
  };
  
  const calculateScore = () => {
    if(!allQuestionsAnswered) return;
    const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
    setTotalScore(total);
  };
  
  const allQuestionsAnswered = Object.keys(scores).length === assessmentQuestions.gad7.length;

  const getInterpretation = (score: number | null) => {
    if (score === null) return null;
    if (score <= 4) return { level: 'Minimal Anxiety', variant: 'default', recommendation: 'Your score suggests you are in a healthy range. Keep practicing healthy coping habits.' };
    if (score <= 9) return { level: 'Mild Anxiety', variant: 'default', recommendation: 'Your score suggests mild anxiety. Consider exploring our resources on stress management.' };
    if (score <= 14) return { level: 'Moderate Anxiety', variant: 'destructive', recommendation: 'Your score suggests moderate anxiety. It might be helpful to talk to a peer supporter or a counselor.' };
    return { level: 'Severe Anxiety', variant: 'destructive', recommendation: 'Your score suggests severe anxiety. We strongly recommend booking an appointment with a counselor for support.' };
  };

  const interpretation = getInterpretation(totalScore);

  return (
    <div className="flex justify-center items-start py-8 px-4">
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">GAD-7 Anxiety Assessment</CardTitle>
          <CardDescription>
            Over the last 2 weeks, how often have you been bothered by the following problems? This tool is for screening purposes and is not a substitute for a professional diagnosis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
            {assessmentQuestions.gad7.map((question, index) => (
              <div key={question.id}>
                <p className="font-medium mb-4">{index + 1}. {question.text}</p>
                <RadioGroup
                  onValueChange={(value) => handleValueChange(question.id, value)}
                  className="flex flex-col sm:flex-row sm:gap-8 gap-4"
                  value={scores[question.id]?.toString()}
                  aria-label={question.text}
                >
                  {assessmentQuestions.options.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.value.toString()} id={`${question.id}-${option.value}`} />
                      <Label htmlFor={`${question.id}-${option.value}`}>{option.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4 border-t pt-6">
          <Button onClick={calculateScore} disabled={!allQuestionsAnswered}>
            Calculate My Score
          </Button>
          {totalScore !== null && interpretation && (
            <Alert variant={interpretation.variant} className="w-full">
              <Lightbulb className="h-4 w-4" />
              <AlertTitle>Your Result: {totalScore} - {interpretation.level}</AlertTitle>
              <AlertDescription>
                {interpretation.recommendation}
                {totalScore >= 10 && (
                    <Button variant="link" asChild className="p-0 h-auto ml-1 text-destructive">
                        <Link href="/booking">Book a counselor now</Link>
                    </Button>
                )}
              </AlertDescription>
            </Alert>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
