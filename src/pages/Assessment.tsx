import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/store/useStore';
import { CheckCircle2, XCircle, ChevronRight } from 'lucide-react';

export function Assessment() {
  const { assessments, conditions, completeAssessment, userProgress } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentAssessment = assessments[currentIndex];
  const condition = conditions.find(c => c.id === currentAssessment?.conditionId);

  const handleAnswerSelect = (answerId: string) => {
    if (showExplanation) return;
    setSelectedAnswer(answerId);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setShowExplanation(true);

    const isCorrect = selectedAnswer === currentAssessment.correctAnswer;
    completeAssessment(currentAssessment.id, isCorrect ? 100 : 0);
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setShowExplanation(false);
    setCurrentIndex((prev) => (prev + 1) % assessments.length);
  };

  if (!currentAssessment) {
    return <div>No assessments available</div>;
  }

  const isCorrect = selectedAnswer === currentAssessment.correctAnswer;
  const progress = Object.keys(userProgress.assessmentScores).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Assessment</h1>
        <p className="text-muted-foreground">
          Test your knowledge with Step 3-style questions
        </p>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Questions Answered</p>
              <p className="text-2xl font-bold">{progress} / {assessments.length}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Current Question</p>
              <p className="text-2xl font-bold">{currentIndex + 1} / {assessments.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge>{condition?.name}</Badge>
            <Badge variant="outline" className="capitalize">{currentAssessment.difficulty}</Badge>
            <Badge variant="outline" className="capitalize">{currentAssessment.type}</Badge>
          </div>
          <CardTitle className="text-xl">{currentAssessment.question}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Options */}
          <div className="space-y-3">
            {currentAssessment.options?.map((option) => {
              const isSelected = selectedAnswer === option.id;
              const isCorrectOption = option.id === currentAssessment.correctAnswer;
              const showCorrect = showExplanation && isCorrectOption;
              const showIncorrect = showExplanation && isSelected && !isCorrect;

              return (
                <button
                  key={option.id}
                  onClick={() => handleAnswerSelect(option.id)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    isSelected && !showExplanation
                      ? 'border-primary bg-primary/10'
                      : showCorrect
                      ? 'border-green-500 bg-green-500/10'
                      : showIncorrect
                      ? 'border-red-500 bg-red-500/10'
                      : 'border-border hover:border-primary/50'
                  } ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-semibold">
                      {option.id.toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p>{option.text}</p>
                    </div>
                    {showCorrect && <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />}
                    {showIncorrect && <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <Card className={isCorrect ? 'border-green-500 bg-green-500/5' : 'border-red-500 bg-red-500/5'}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                      Correct!
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-red-500" />
                      Incorrect
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm">{currentAssessment.explanation}</p>
                <div>
                  <p className="text-xs font-semibold mb-1">References:</p>
                  <ul className="space-y-1">
                    {currentAssessment.references.map((ref, idx) => (
                      <li key={idx} className="text-xs text-muted-foreground">• {ref}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            {!showExplanation ? (
              <Button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className="w-full"
              >
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNext} className="w-full group">
                Next Question
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
