import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Clock, Calendar } from 'lucide-react';

const upcomingAssessments = [
  {
    title: 'DSA Mock Test',
    description: 'Test your data structures and algorithms knowledge',
    duration: '60 minutes',
    date: 'Tomorrow, 10:00 AM',
  },
  {
    title: 'System Design Review',
    description: 'Design scalable distributed systems',
    duration: '45 minutes',
    date: 'Wed, 2:00 PM',
  },
  {
    title: 'HR Interview Prep',
    description: 'Practice behavioral questions',
    duration: '30 minutes',
    date: 'Friday, 11:00 AM',
  },
];

const pastAssessments = [
  {
    title: 'Aptitude Test',
    score: '85%',
    date: 'Last week',
  },
  {
    title: 'Coding Challenge',
    score: '72%',
    date: '2 weeks ago',
  },
];

export function AssessmentsPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-foreground">Assessments</h1>
        <p className="text-muted mt-2">Track your upcoming and past assessments.</p>
      </div>

      <div className="space-y-6">
        <h2 className="font-serif text-xl font-semibold text-foreground">Upcoming</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingAssessments.map((assessment) => (
            <Card key={assessment.title}>
              <CardHeader>
                <CardTitle>{assessment.title}</CardTitle>
                <CardDescription>{assessment.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Clock className="h-4 w-4" />
                  <span>{assessment.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Calendar className="h-4 w-4" />
                  <span>{assessment.date}</span>
                </div>
                <Button variant="secondary" size="sm" className="w-full">
                  Prepare
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-border">
        <h2 className="font-serif text-xl font-semibold text-foreground">Past Assessments</h2>
        <div className="space-y-3">
          {pastAssessments.map((assessment) => (
            <div
              key={assessment.title}
              className="flex items-center justify-between p-4 border border-border rounded-lg"
            >
              <div>
                <p className="font-medium text-foreground">{assessment.title}</p>
                <p className="text-sm text-muted">{assessment.date}</p>
              </div>
              <span className="text-lg font-semibold text-accent">{assessment.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
