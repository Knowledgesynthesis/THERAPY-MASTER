import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/store/useStore';
import { Calendar, TestTube } from 'lucide-react';

export function Monitoring() {
  const { conditions } = useStore();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Monitoring Dashboard</h1>
        <p className="text-muted-foreground">
          Comprehensive monitoring schedules for chronic disease management
        </p>
      </div>

      <div className="space-y-6">
        {conditions.map((condition) => (
          <Card key={condition.id}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <CardTitle className="text-xl">{condition.name}</CardTitle>
                <Badge variant="outline">{condition.category}</Badge>
              </div>
              <CardDescription>Recommended monitoring schedule and labs</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {condition.monitoring.map((item, idx) => (
                  <div key={idx} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <TestTube className="h-4 w-4 text-primary" />
                        <h4 className="font-semibold">{item.test}</h4>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground">{item.rationale}</p>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <Badge variant="secondary" className="text-xs">
                        {item.frequency}
                      </Badge>
                    </div>

                    {item.normalRange && (
                      <div className="pt-2 border-t">
                        <p className="text-xs">
                          <span className="font-medium">Goal: </span>
                          <span className="text-muted-foreground">{item.normalRange}</span>
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
