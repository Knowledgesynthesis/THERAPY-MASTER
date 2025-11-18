import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Treatment } from '@/types';

interface TreatmentPanelProps {
  title: string;
  treatments: Treatment[];
  variant?: 'default' | 'primary' | 'secondary';
}

export function TreatmentPanel({ title, treatments, variant = 'default' }: TreatmentPanelProps) {
  const variantStyles = {
    default: 'border-border',
    primary: 'border-primary/50 bg-primary/5',
    secondary: 'border-secondary/50 bg-secondary/5',
  };

  return (
    <Card className={variantStyles[variant]}>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {treatments.map((treatment) => (
          <div key={treatment.id} className="border-l-4 border-primary pl-4 py-2">
            <h4 className="font-semibold text-base mb-2">{treatment.name}</h4>
            <p className="text-sm text-muted-foreground mb-3">{treatment.description}</p>

            <div className="space-y-2 text-sm">
              <div>
                <span className="font-medium">Indications: </span>
                <span className="text-muted-foreground">{treatment.indications.join('; ')}</span>
              </div>

              {treatment.contraindications.length > 0 && (
                <div>
                  <span className="font-medium text-destructive">Contraindications: </span>
                  <span className="text-muted-foreground">{treatment.contraindications.join('; ')}</span>
                </div>
              )}

              <div>
                <span className="font-medium">Side Effects: </span>
                <span className="text-muted-foreground">{treatment.sideEffects.join(', ')}</span>
              </div>

              <div>
                <span className="font-medium">Monitoring: </span>
                <span className="text-muted-foreground">{treatment.monitoring.join(', ')}</span>
              </div>

              {treatment.dosing && (
                <div>
                  <span className="font-medium">Dosing: </span>
                  <span className="text-muted-foreground">{treatment.dosing}</span>
                </div>
              )}

              <div className="pt-2">
                <Badge variant="secondary" className="text-xs">
                  {treatment.evidence}
                </Badge>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
