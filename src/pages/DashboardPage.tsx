import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { ArrowRight, Calendar } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Progress } from '../components/ui/Progress';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { createAnalysisEntry } from '../lib/analysisEngine';
import { saveHistoryEntry } from '../lib/storage';

const skillData = [
  { subject: 'DSA', A: 75, fullMark: 100 },
  { subject: 'System Design', A: 60, fullMark: 100 },
  { subject: 'Communication', A: 80, fullMark: 100 },
  { subject: 'Resume', A: 85, fullMark: 100 },
  { subject: 'Aptitude', A: 70, fullMark: 100 },
];

const assessments = [
  { title: 'DSA Mock Test', date: 'Tomorrow, 10:00 AM' },
  { title: 'System Design Review', date: 'Wed, 2:00 PM' },
  { title: 'HR Interview Prep', date: 'Friday, 11:00 AM' },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const activityDays = [true, true, true, false, true, false, false];

export function DashboardPage() {
  const navigate = useNavigate();
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [jdText, setJdText] = useState('');
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');

  useEffect(() => {
    if (jdText.length > 0 && jdText.length < 200) {
      setWarning('This JD is too short to analyze deeply. Paste full JD for better output.');
    } else {
      setWarning('');
    }
  }, [jdText]);

  const handleAnalyze = () => {
    if (!jdText.trim()) {
      setError('Job description is required');
      return;
    }

    setError('');
    const entry = createAnalysisEntry(jdText, company, role);
    saveHistoryEntry(entry);
    navigate('/results', { state: { entryId: entry.id } });
  };

  return (
    <div className="space-y-6">
      {/* JD Analysis Form */}
      <Card>
        <CardHeader>
          <CardTitle>Analyze Job Description</CardTitle>
          <CardDescription>
            Paste a job description to get personalized preparation guidance.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="Company name (optional)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
            <Input
              placeholder="Role (optional)"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
          <Textarea
            placeholder="Paste job description here..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            className="min-h-[150px]"
          />
          {warning && (
            <p className="text-warning text-sm">{warning}</p>
          )}
          {error && (
            <p className="text-accent text-sm">{error}</p>
          )}
          <Button onClick={handleAnalyze} className="w-full md:w-auto">
            Analyze JD
          </Button>
        </CardContent>
      </Card>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="relative h-48 w-48">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#E5E5E5"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#8B0000"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 45 * 0.72} ${2 * Math.PI * 45}`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-serif font-bold text-foreground">72</span>
                <span className="text-sm text-muted">/ 100</span>
              </div>
            </div>
            <p className="mt-4 text-muted">Readiness Score</p>
          </CardContent>
        </Card>

        {/* Skill Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillData}>
                  <PolarGrid stroke="#E5E5E5" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#6B6B6B', fontSize: 12 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Skills"
                    dataKey="A"
                    stroke="#8B0000"
                    fill="#8B0000"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Continue Practice */}
        <Card>
          <CardHeader>
            <CardTitle>Continue Practice</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-foreground">Dynamic Programming</p>
                <p className="text-sm text-muted">3 / 10 completed</p>
              </div>
              <Progress value={3} max={10} />
              <Button variant="secondary" size="sm" className="gap-2">
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-foreground">Problems Solved: <span className="font-medium">12 / 20</span> this week</p>
              </div>
              <Progress value={12} max={20} />
              <div className="flex justify-between pt-2">
                {days.map((day, index) => (
                  <div key={day} className="flex flex-col items-center gap-2">
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium ${
                        activityDays[index]
                          ? 'bg-accent text-white'
                          : 'bg-border text-muted'
                      }`}
                    >
                      {day[0]}
                    </div>
                    <span className="text-xs text-muted">{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Assessments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Assessments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {assessments.map((assessment) => (
                <div
                  key={assessment.title}
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                >
                  <span className="font-medium text-foreground">{assessment.title}</span>
                  <div className="flex items-center gap-2 text-muted">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">{assessment.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
