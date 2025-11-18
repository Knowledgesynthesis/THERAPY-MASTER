import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, FlaskConical, ClipboardCheck, TrendingUp, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/useStore';

export function Home() {
  const { conditions, userProgress } = useStore();

  const stats = {
    totalConditions: conditions.length,
    studiedConditions: userProgress.conditionsStudied.length,
    completedCases: userProgress.completedCases.length,
    assessmentsTaken: Object.keys(userProgress.assessmentScores).length,
  };

  const features = [
    {
      title: 'Conditions',
      description: 'Evidence-based treatment protocols for chronic diseases',
      icon: BookOpen,
      href: '/conditions',
      count: stats.totalConditions,
    },
    {
      title: 'Case Scenarios',
      description: 'Interactive patient cases with treatment sequencing',
      icon: FlaskConical,
      href: '/cases',
      count: stats.completedCases,
    },
    {
      title: 'Assessments',
      description: 'Test your knowledge with Step 3-style questions',
      icon: ClipboardCheck,
      href: '/assessment',
      count: stats.assessmentsTaken,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Welcome to Therapy Master</h1>
        <p className="text-xl text-muted-foreground">
          Master evidence-based treatment sequencing for chronic disease management
        </p>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Your Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Conditions Studied</p>
              <p className="text-3xl font-bold">{stats.studiedConditions}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Cases Completed</p>
              <p className="text-3xl font-bold">{stats.completedCases}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Assessments Taken</p>
              <p className="text-3xl font-bold">{stats.assessmentsTaken}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total Conditions</p>
              <p className="text-3xl font-bold">{stats.totalConditions}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Features Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="relative overflow-hidden">
            <CardHeader>
              <feature.icon className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to={feature.href}>
                <Button variant="outline" className="w-full group">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Key Learning Areas */}
      <Card>
        <CardHeader>
          <CardTitle>What You'll Learn</CardTitle>
          <CardDescription>Master the complete treatment decision framework</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold">Treatment Sequencing</h4>
              <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                <li>First-line therapy selection</li>
                <li>Add-on medication logic</li>
                <li>When to switch vs. intensify</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Clinical Decision-Making</h4>
              <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                <li>Monitoring intervals and labs</li>
                <li>Complication prevention</li>
                <li>Outpatient vs. inpatient management</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <Card className="border-muted-foreground/20">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground text-center">
            <strong>Educational Use Only:</strong> This platform is designed for medical education and board exam preparation.
            It is not intended for clinical decision-making. Always refer to current clinical guidelines and consult with
            appropriate specialists for patient care decisions.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
