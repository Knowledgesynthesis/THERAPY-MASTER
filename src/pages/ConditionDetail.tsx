import { useParams, Link } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import { TreatmentPanel } from '@/components/conditions/TreatmentPanel';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ArrowLeft, AlertTriangle, CheckCircle2, Activity } from 'lucide-react';
import { useEffect } from 'react';

export function ConditionDetail() {
  const { id } = useParams<{ id: string }>();
  const { conditions, studyCondition } = useStore();
  const condition = conditions.find(c => c.id === id);

  useEffect(() => {
    if (condition) {
      studyCondition(condition.id);
    }
  }, [condition, studyCondition]);

  if (!condition) {
    return (
      <div className="space-y-4">
        <p>Condition not found</p>
        <Link to="/conditions">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Conditions
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <Link to="/conditions">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Conditions
          </Button>
        </Link>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">{condition.name}</h1>
            <Badge>{condition.category}</Badge>
          </div>
          <p className="text-lg text-muted-foreground">{condition.description}</p>
        </div>

        {/* Guidelines */}
        <div className="flex flex-wrap gap-2">
          {condition.guidelines.map((guideline, idx) => (
            <Badge key={idx} variant="outline" className="text-xs">
              {guideline}
            </Badge>
          ))}
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="treatment">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="treatment">Treatment</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          <TabsTrigger value="complications">Prevention</TabsTrigger>
          <TabsTrigger value="disposition">Disposition</TabsTrigger>
        </TabsList>

        <TabsContent value="treatment" className="space-y-6 mt-6">
          <TreatmentPanel
            title="First-Line Therapy"
            treatments={condition.firstLine}
            variant="primary"
          />

          {condition.addOn.length > 0 && (
            <TreatmentPanel
              title="Add-On Therapy"
              treatments={condition.addOn}
              variant="secondary"
            />
          )}

          {condition.switchOptions.length > 0 && (
            <TreatmentPanel
              title="Switch Options"
              treatments={condition.switchOptions}
            />
          )}

          {/* Pitfalls */}
          <Card className="border-destructive/50 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Common Pitfalls
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {condition.pitfalls.map((pitfall, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-destructive mt-1">•</span>
                    <span>{pitfall}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Monitoring Schedule
              </CardTitle>
              <CardDescription>Recommended tests and intervals for ongoing management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {condition.monitoring.map((item, idx) => (
                  <div key={idx} className="border-l-4 border-primary pl-4 py-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.test}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{item.rationale}</p>
                        {item.normalRange && (
                          <p className="text-sm mt-2">
                            <span className="font-medium">Goal: </span>
                            <span className="text-muted-foreground">{item.normalRange}</span>
                          </p>
                        )}
                      </div>
                      <Badge variant="outline" className="ml-4 whitespace-nowrap">
                        {item.frequency}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="complications" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                Complication Prevention
              </CardTitle>
              <CardDescription>Screening and preventive measures</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {condition.complicationsPrevention.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="disposition" className="space-y-4 mt-6">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Outpatient Management</CardTitle>
                <CardDescription>Appropriate for outpatient care when:</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {condition.outpatientVsInpatient.outpatient.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-destructive/50">
              <CardHeader>
                <CardTitle className="text-lg">Inpatient Management</CardTitle>
                <CardDescription>Hospital admission indicated for:</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {condition.outpatientVsInpatient.inpatient.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-destructive bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Red Flags
              </CardTitle>
              <CardDescription>Signs requiring immediate escalation of care</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {condition.outpatientVsInpatient.redFlags.map((flag, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm font-medium">
                    <span className="text-destructive">•</span>
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
