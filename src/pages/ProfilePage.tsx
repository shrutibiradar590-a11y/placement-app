import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { User, Mail, GraduationCap, Briefcase } from 'lucide-react';

export function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-foreground">Profile</h1>
        <p className="text-muted mt-2">Manage your personal information.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardContent className="pt-6 text-center">
            <div className="h-24 w-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-12 w-12 text-white" />
            </div>
            <h2 className="font-serif text-xl font-semibold text-foreground">Student User</h2>
            <p className="text-muted">Computer Science</p>
            <p className="text-sm text-muted mt-1">Batch 2024</p>
          </CardContent>
        </Card>

        {/* Edit Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Edit Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <Input defaultValue="Student User" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <Input defaultValue="student@example.com" className="pl-10" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Degree</label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <Input defaultValue="B.Tech Computer Science" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Target Role</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <Input defaultValue="Software Engineer" className="pl-10" />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button>Save Changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Card */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-accent">47</p>
                <p className="text-muted text-sm">Problems Solved</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-accent">12</p>
                <p className="text-muted text-sm">Mock Interviews</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-accent">8</p>
                <p className="text-muted text-sm">Assessments</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-accent">72%</p>
                <p className="text-muted text-sm">Avg. Score</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
