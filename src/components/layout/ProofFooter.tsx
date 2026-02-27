import { useState } from 'react';

interface ProofItem {
  id: string;
  label: string;
  checked: boolean;
  proof: string;
}

export function ProofFooter() {
  const [items, setItems] = useState<ProofItem[]>([
    { id: '1', label: 'UI Built', checked: false, proof: '' },
    { id: '2', label: 'Logic Working', checked: false, proof: '' },
    { id: '3', label: 'Test Passed', checked: false, proof: '' },
    { id: '4', label: 'Deployed', checked: false, proof: '' },
  ]);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const updateProof = (id: string, proof: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, proof } : item))
    );
  };

  return (
    <div className="border-t border-border bg-card p-6">
      <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
        Proof Checklist
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div key={item.id} className="space-y-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleItem(item.id)}
                className="h-5 w-5 rounded border-border text-accent focus:ring-accent"
              />
              <span className={item.checked ? 'text-foreground' : 'text-muted'}>
                {item.label}
              </span>
            </label>
            {item.checked && (
              <input
                type="text"
                placeholder="Proof (e.g., commit hash, screenshot)"
                value={item.proof}
                onChange={(e) => updateProof(item.id, e.target.value)}
                className="w-full text-sm px-3 py-2 rounded border border-border bg-background focus:outline-none focus:ring-1 focus:ring-accent"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
