import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export function Cases() {
  const { cases, conditions, userProgress } = useStore();

  const getCaseCondition = (caseId: string) => {
    const caseItem = cases.find(c => c.id === caseId);
    if (!caseItem) return null;
    return conditions.find(c => c.id === caseItem.conditionId);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Case Scenarios</h1>
        <p className="text-muted-foreground">
          Practice treatment sequencing with interactive patient cases
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {cases.map((caseScenario) => {
          const condition = getCaseCondition(caseScenario.id);
          const isCompleted = userProgress.completedCases.includes(caseScenario.id);

          return (
            <Card key={caseScenario.id} className="relative">
              {isCompleted && (
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    Completed
                  </Badge>
                </div>
              )}

              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">
                      {condition?.name || 'Unknown Condition'}
                    </CardTitle>
                    <Badge variant="outline">{condition?.category}</Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Patient Profile</h4>
                  <p className="text-sm text-muted-foreground">
                    {caseScenario.patientProfile.age}yo {caseScenario.patientProfile.sex === 'M' ? 'Male' : 'Female'}
                    {caseScenario.patientProfile.comorbidities.length > 0 &&
                      ` with ${caseScenario.patientProfile.comorbidities.join(', ')}`}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">Presentation</h4>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {caseScenario.presentation}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">Learning Objectives</h4>
                  <ul className="space-y-1">
                    {caseScenario.learningObjectives.slice(0, 2).map((obj, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to={`/cases/${caseScenario.id}`}>
                  <Button className="w-full group">
                    Start Case
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
