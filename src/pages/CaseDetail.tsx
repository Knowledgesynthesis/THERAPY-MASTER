import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle2, User, Calendar } from 'lucide-react';

export function CaseDetail() {
  const { id } = useParams<{ id: string }>();
  const { cases, conditions, completeCase } = useStore();
  const [currentStep, setCurrentStep] = useState(0);

  const caseScenario = cases.find(c => c.id === id);
  const condition = caseScenario ? conditions.find(c => c.id === caseScenario.conditionId) : null;

  if (!caseScenario || !condition) {
    return (
      <div className="space-y-4">
        <p>Case not found</p>
        <Link to="/cases">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cases
          </Button>
        </Link>
      </div>
    );
  }

  const handleComplete = () => {
    completeCase(caseScenario.id);
    setCurrentStep(caseScenario.correctPath.length);
  };

  const isCompleted = currentStep >= caseScenario.correctPath.length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="space-y-4">
        <Link to="/cases">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cases
          </Button>
        </Link>

        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight">{condition.name} Case</h1>
          <Badge>{condition.category}</Badge>
        </div>
      </div>

      {/* Patient Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Patient Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Demographics</p>
              <p className="font-medium">
                {caseScenario.patientProfile.age}yo {caseScenario.patientProfile.sex === 'M' ? 'Male' : 'Female'}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Comorbidities</p>
              <p className="font-medium">
                {caseScenario.patientProfile.comorbidities.join(', ') || 'None'}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Current Medications</p>
              <p className="font-medium">
                {caseScenario.patientProfile.currentMedications.join(', ') || 'None'}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Allergies</p>
              <p className="font-medium">{caseScenario.patientProfile.allergies.join(', ')}</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Social History</p>
            <p className="font-medium">{caseScenario.patientProfile.socialHistory}</p>
          </div>
        </CardContent>
      </Card>

      {/* Presentation */}
      <Card>
        <CardHeader>
          <CardTitle>Presentation</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{caseScenario.presentation}</p>
        </CardContent>
      </Card>

      {/* Labs */}
      <Card>
        <CardHeader>
          <CardTitle>Initial Labs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-3">
            {caseScenario.labs.map((lab, idx) => (
              <div
                key={idx}
                className={`p-3 border rounded-lg ${lab.abnormal ? 'border-destructive/50 bg-destructive/5' : ''}`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium">{lab.test}</span>
                  <span className={lab.abnormal ? 'text-destructive font-semibold' : ''}>
                    {lab.value} {lab.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Treatment Path */}
      <Card>
        <CardHeader>
          <CardTitle>Evidence-Based Treatment Path</CardTitle>
          <CardDescription>Follow the guideline-directed treatment sequence</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {caseScenario.correctPath.map((step, idx) => (
            <div
              key={idx}
              className={`border-l-4 pl-4 py-3 ${
                idx < currentStep ? 'border-green-500 bg-green-500/5' : 'border-muted'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  {step.stepNumber}
                </div>
                <div className="flex-1 space-y-2">
                  <h4 className="font-semibold">{step.description}</h4>
                  {step.medication && (
                    <Badge variant="outline">{step.medication}</Badge>
                  )}
                  <p className="text-sm text-muted-foreground">
                    <strong>Rationale:</strong> {step.rationale}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Expected Outcome:</strong> {step.expectedOutcome}
                  </p>
                </div>
                {idx < currentStep && (
                  <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Case Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {caseScenario.timeline.map((event, idx) => (
              <div key={idx} className="border-l-2 border-primary pl-4 pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline">{event.date}</Badge>
                </div>
                <p className="text-sm mb-2">{event.description}</p>
                {event.intervention && (
                  <p className="text-sm text-muted-foreground">
                    <strong>Intervention:</strong> {event.intervention}
                  </p>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Objectives */}
      <Card>
        <CardHeader>
          <CardTitle>Learning Objectives</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {caseScenario.learningObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        {!isCompleted ? (
          <>
            {currentStep < caseScenario.correctPath.length && (
              <Button onClick={() => setCurrentStep(prev => prev + 1)} className="flex-1">
                Next Step ({currentStep + 1}/{caseScenario.correctPath.length})
              </Button>
            )}
            {currentStep === caseScenario.correctPath.length && (
              <Button onClick={handleComplete} className="flex-1">
                Mark as Complete
              </Button>
            )}
          </>
        ) : (
          <div className="flex-1 p-4 bg-green-500/10 border border-green-500 rounded-lg text-center">
            <CheckCircle2 className="h-6 w-6 text-green-500 mx-auto mb-2" />
            <p className="font-semibold text-green-500">Case Completed!</p>
          </div>
        )}
      </div>
    </div>
  );
}
