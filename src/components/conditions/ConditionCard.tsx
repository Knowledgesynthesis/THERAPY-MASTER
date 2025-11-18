import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronRight } from 'lucide-react';
import type { Condition } from '@/types';

interface ConditionCardProps {
  condition: Condition;
}

export function ConditionCard({ condition }: ConditionCardProps) {
  return (
    <Link to={`/conditions/${condition.id}`}>
      <Card className="h-full transition-all hover:shadow-lg hover:scale-[1.02] cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-xl mb-2">{condition.name}</CardTitle>
              <Badge variant="outline" className="mb-2">{condition.category}</Badge>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </div>
          <CardDescription>{condition.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-semibold">First-line: </span>
              <span className="text-muted-foreground">
                {condition.firstLine.map(t => t.name).join(', ')}
              </span>
            </div>
            <div>
              <span className="font-semibold">Guidelines: </span>
              <span className="text-muted-foreground text-xs">
                {condition.guidelines[0]}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
