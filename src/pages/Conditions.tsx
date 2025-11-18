import { useState } from 'react';
import { ConditionCard } from '@/components/conditions/ConditionCard';
import { useStore } from '@/store/useStore';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function Conditions() {
  const { conditions } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(conditions.map(c => c.category)))];
  const filteredConditions = selectedCategory === 'all'
    ? conditions
    : conditions.filter(c => c.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Conditions</h1>
        <p className="text-muted-foreground">
          Evidence-based treatment protocols for chronic disease management
        </p>
      </div>

      {/* Category Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className="cursor-pointer capitalize"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Conditions Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredConditions.map((condition) => (
          <ConditionCard key={condition.id} condition={condition} />
        ))}
      </div>
    </div>
  );
}
