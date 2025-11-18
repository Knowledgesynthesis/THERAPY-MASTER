import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { Moon, Sun, RotateCcw } from 'lucide-react';

export function Settings() {
  const { darkMode, toggleDarkMode, userProgress, updateProgress } = useStore();

  const handleResetProgress = () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      updateProgress({
        assessmentScores: {},
        completedCases: [],
        conditionsStudied: [],
        masteryLevels: {},
      });
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your preferences and app settings
        </p>
      </div>

      {/* Theme */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize the app's visual appearance</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="font-medium">Dark Mode</div>
              <div className="text-sm text-muted-foreground">
                {darkMode ? 'Dark theme active' : 'Light theme active'}
              </div>
            </div>
            <Button variant="outline" size="icon" onClick={toggleDarkMode}>
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Your Progress</CardTitle>
          <CardDescription>View and manage your learning progress</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Conditions Studied</p>
              <p className="text-2xl font-bold">{userProgress.conditionsStudied.length}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Cases Completed</p>
              <p className="text-2xl font-bold">{userProgress.completedCases.length}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Assessments</p>
              <p className="text-2xl font-bold">{Object.keys(userProgress.assessmentScores).length}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Last Accessed</p>
              <p className="text-sm font-medium">{new Date(userProgress.lastAccessed).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="pt-4 border-t">
            <Button variant="destructive" onClick={handleResetProgress} className="w-full">
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset All Progress
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader>
          <CardTitle>About</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            <strong>Therapy Master</strong> is an evidence-based medical education platform designed
            to teach treatment sequencing and chronic disease management.
          </p>
          <p>
            All content is based on current clinical practice guidelines including ADA, ACC/AHA, GOLD,
            KDIGO, and other authoritative sources.
          </p>
          <p className="pt-4 border-t">
            <strong>Version:</strong> 1.0.0
          </p>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <Card className="border-muted-foreground/20">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">
            <strong>Educational Use Only:</strong> This platform is designed for medical education
            and board exam preparation. It is not intended for clinical decision-making. Always refer
            to current clinical guidelines and consult with appropriate specialists for patient care
            decisions.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
