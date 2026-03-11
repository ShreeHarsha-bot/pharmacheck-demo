import { Hash, User, Clock, ArrowRight } from 'lucide-react';

const actionColors = {
  'Manufactured': 'border-primary text-primary',
  'Shipped to Wholesaler': 'border-chain text-chain',
  'Received by Wholesaler': 'border-chain text-chain',
  'Shipped to Chemist': 'border-verified text-verified',
  'Received by Chemist': 'border-verified text-verified',
  'Sold to Customer': 'border-primary text-primary',
  'RECALLED': 'border-recalled text-recalled',
};

export default function BlockchainTimeline({ blocks }) {
  if (!blocks || blocks.length === 0) {
    return <p className="text-muted-foreground text-sm">No blocks found.</p>;
  }

  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        const isLast = i === blocks.length - 1;
        const colorClass = actionColors[block.action] || 'border-border text-foreground';

        return (
          <div key={block.hash} className="relative">
            {i < blocks.length - 1 && (
              <div className="absolute left-5 top-14 w-0.5 h-full bg-border" />
            )}
            <div
              className={`relative border rounded-xl p-4 transition-all ${colorClass} ${
                isLast ? 'glow-chain bg-card' : 'bg-card/50'
              }`}
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-mono font-bold ${
                    isLast ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'
                  }`}>
                    #{block.index}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{block.action}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                      <User className="w-3 h-3" />
                      <span>{block.actor}</span>
                      <span className="text-border">•</span>
                      <span className="capitalize">{block.role}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right text-xs space-y-1">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {new Date(block.timestamp).toLocaleString()}
                  </div>
                  <div className="font-mono text-muted-foreground/60">
                    <span className="text-muted-foreground/40">hash:</span> {block.hash}
                  </div>
                  <div className="font-mono text-muted-foreground/40">
                    <span>prev:</span> {block.previousHash.slice(0, 8)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
