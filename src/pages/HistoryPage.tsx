import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { getHistory, deleteHistoryEntry } from '../lib/storage';
import { formatDate } from '../lib/utils';
import type { HistoryEntry } from '../types';

export function HistoryPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    try {
      const data = getHistory();
      setHistory(data);
    } catch (err) {
      setError('One saved entry could not be loaded. Create a new analysis.');
    }
  };

  const handleDelete = (id: string) => {
    deleteHistoryEntry(id);
    loadHistory();
  };

  const handleView = (entry: HistoryEntry) => {
    navigate('/results', { state: { entryId: entry.id } });
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-foreground">History</h1>
        <p className="text-muted mt-2">View your past job description analyses.</p>
      </div>

      {error && (
        <div className="p-4 border border-warning/30 bg-warning/10 rounded-lg flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-warning" />
          <p className="text-foreground">{error}</p>
        </div>
      )}

      {history.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted">No history yet. Analyze a job description to get started.</p>
            <Button
              variant="secondary"
              className="mt-4"
              onClick={() => navigate('/dashboard')}
            >
              Go to Dashboard
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((entry) => (
            <Card key={entry.id} className="hover:border-accent transition-colors">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium text-foreground">
                        {entry.company || 'Unknown Company'}
                      </h3>
                      {entry.role && (
                        <Badge variant="secondary">{entry.role}</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted">
                      Analyzed on {formatDate(entry.createdAt)}
                    </p>
                    {entry.updatedAt !== entry.createdAt && (
                      <p className="text-xs text-muted mt-1">
                        Updated on {formatDate(entry.updatedAt)}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-2xl font-serif font-bold text-accent">
                        {entry.finalScore}
                      </p>
                      <p className="text-xs text-muted">Score</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleView(entry)}
                        className="gap-1"
                      >
                        View
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(entry.id)}
                        className="text-muted hover:text-accent"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
