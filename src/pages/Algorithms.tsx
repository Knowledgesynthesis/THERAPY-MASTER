import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/store/useStore';
import { ArrowRight } from 'lucide-react';

export function Algorithms() {
  const { conditions } = useStore();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Treatment Algorithms</h1>
        <p className="text-muted-foreground">
          Visual treatment pathways and decision trees for chronic disease management
        </p>
      </div>

      <div className="grid gap-6">
        {conditions.map((condition) => (
          <Card key={condition.id}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <CardTitle className="text-xl">{condition.name}</CardTitle>
                <Badge variant="outline">{condition.category}</Badge>
              </div>
              <CardDescription>Evidence-based treatment sequencing pathway</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                {/* Step 1: First Line */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    1
                  </div>
                  <div className="flex-1 border rounded-lg p-4 bg-primary/5">
                    <h4 className="font-semibold mb-2">First-Line Therapy</h4>
                    <div className="flex flex-wrap gap-2">
                      {condition.firstLine.map((treatment) => (
                        <Badge key={treatment.id} variant="default">
                          {treatment.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <ArrowRight className="h-6 w-6 text-muted-foreground rotate-90" />
                </div>

                {/* Step 2: Reassess */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">
                    2
                  </div>
                  <div className="flex-1 border rounded-lg p-4 bg-secondary/5">
                    <h4 className="font-semibold mb-2">Reassess Response</h4>
                    <p className="text-sm text-muted-foreground">
                      Monitor at guideline-directed intervals. If not at goal, proceed to add-on therapy.
                    </p>
                  </div>
                </div>

                {condition.addOn.length > 0 && (
                  <>
                    <div className="flex justify-center">
                      <ArrowRight className="h-6 w-6 text-muted-foreground rotate-90" />
                    </div>

                    {/* Step 3: Add-On */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                        3
                      </div>
                      <div className="flex-1 border rounded-lg p-4 bg-accent/5">
                        <h4 className="font-semibold mb-2">Add-On Therapy</h4>
                        <div className="flex flex-wrap gap-2">
                          {condition.addOn.map((treatment) => (
                            <Badge key={treatment.id} variant="secondary">
                              {treatment.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {condition.switchOptions.length > 0 && (
                  <>
                    <div className="flex justify-center">
                      <ArrowRight className="h-6 w-6 text-muted-foreground rotate-90" />
                    </div>

                    {/* Step 4: Switch */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center font-bold">
                        4
                      </div>
                      <div className="flex-1 border rounded-lg p-4">
                        <h4 className="font-semibold mb-2">Switch Options (if intolerant)</h4>
                        <div className="flex flex-wrap gap-2">
                          {condition.switchOptions.map((treatment) => (
                            <Badge key={treatment.id} variant="outline">
                              {treatment.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
