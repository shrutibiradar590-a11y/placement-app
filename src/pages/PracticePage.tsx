import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';

export function PracticePage() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-foreground">Practice</h1>
        <p className="text-muted mt-2">Sharpen your skills with curated problems.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Arrays & Strings</CardTitle>
            <CardDescription>Fundamental data structures</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted">25 problems</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Linked Lists</CardTitle>
            <CardDescription>Pointer manipulation</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted">15 problems</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Trees & Graphs</CardTitle>
            <CardDescription>Hierarchical and network structures</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted">20 problems</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Dynamic Programming</CardTitle>
            <CardDescription>Optimization techniques</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted">18 problems</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sorting & Searching</CardTitle>
            <CardDescription>Algorithm fundamentals</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted">12 problems</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Design</CardTitle>
            <CardDescription>Scalable architecture</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted">8 problems</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
