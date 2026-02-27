import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { BookOpen, FileText, Video, Link as LinkIcon } from 'lucide-react';

const resources = [
  {
    category: 'Study Materials',
    icon: BookOpen,
    items: [
      { title: 'DSA Cheat Sheet', type: 'PDF' },
      { title: 'System Design Primer', type: 'Article' },
      { title: 'Interview Patterns', type: 'Guide' },
    ],
  },
  {
    category: 'Video Tutorials',
    icon: Video,
    items: [
      { title: 'Binary Search Explained', type: 'Video' },
      { title: 'Graph Algorithms', type: 'Playlist' },
      { title: 'Behavioral Interview Tips', type: 'Video' },
    ],
  },
  {
    category: 'Templates',
    icon: FileText,
    items: [
      { title: 'Resume Template', type: 'DOCX' },
      { title: 'Cover Letter Sample', type: 'DOCX' },
      { title: 'Project README Template', type: 'MD' },
    ],
  },
  {
    category: 'External Links',
    icon: LinkIcon,
    items: [
      { title: 'LeetCode', type: 'Link' },
      { title: 'HackerRank', type: 'Link' },
      { title: 'Glassdoor Reviews', type: 'Link' },
    ],
  },
];

export function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-foreground">Resources</h1>
        <p className="text-muted mt-2">Curated materials to help you prepare.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map((section) => {
          const Icon = section.icon;
          return (
            <Card key={section.category}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <CardTitle>{section.category}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-center justify-between p-3 border border-border rounded-lg hover:border-accent transition-colors cursor-pointer"
                    >
                      <span className="text-foreground">{item.title}</span>
                      <span className="text-xs text-muted bg-border px-2 py-1 rounded">
                        {item.type}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
