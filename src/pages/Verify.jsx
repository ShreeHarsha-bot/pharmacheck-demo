import { useState } from 'react';
import { Link } from 'react-router-dom';
import BlockchainTimeline from '../components/BlockchainTimeline';
import { getMedicine, getLastAction, getBlocksByNfcId, isRecalled } from '../lib/blockchain';
import { Shield, Search, CheckCircle, AlertTriangle, Clock, ChevronDown, ChevronUp } from 'lucide-react';

export default function Verify() {
  const [nfcId, setNfcId] = useState('');
  const [result, setResult] = useState(null);
  const [showTimeline, setShowTimeline] = useState(false);

  const handleVerify = (e) => {
    e.preventDefault();
    const med = getMedicine(nfcId.trim());
    if (!med) {
      setResult({ status: 'not_found' });
      return;
    }
    const recalled = isRecalled(nfcId.trim());
    const lastAction = getLastAction(nfcId.trim());
    const blocks = getBlocksByNfcId(nfcId.trim());
    const sold = lastAction === 'Sold to Customer';

    setResult({ status: recalled ? 'recalled' : sold ? 'verified' : 'in_chain', med, blocks, lastAction });
    setShowTimeline(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold text-foreground">PharmaCheck</span>
          </Link>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Verify Your Medicine</h1>
          <p className="text-muted-foreground">Enter the NFC ID to check authenticity</p>
        </div>

        <form onSubmit={handleVerify} className="flex gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              value={nfcId}
              onChange={e => setNfcId(e.target.value)}
              placeholder="Enter NFC ID (e.g. NFC-0001)"
              required
              className="w-full pl-11 pr-4 py-3 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-lg"
            />
          </div>
          <button type="submit" className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-opacity">
            Verify
          </button>
        </form>

        {result && (
          <div className="animate-fade-in">
            {result.status === 'not_found' && (
              <div className="border border-border rounded-xl p-8 text-center bg-card">
                <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-xl font-bold text-foreground mb-2">Product Not Found</h2>
                <p className="text-muted-foreground">This NFC ID is not registered in the system.</p>
              </div>
            )}

            {result.status === 'in_chain' && (
              <div className="border border-border rounded-xl p-8 text-center bg-card">
                <Clock className="w-12 h-12 text-chain mx-auto mb-4" />
                <h2 className="text-xl font-bold text-foreground mb-2">Still in Supply Chain</h2>
                <p className="text-muted-foreground">This medicine has not been sold yet.</p>
                <p className="text-sm text-muted-foreground mt-2">Last status: <span className="text-chain font-medium">{result.lastAction}</span></p>
              </div>
            )}

            {result.status === 'verified' && (
              <div className="border-2 border-verified rounded-xl p-8 text-center bg-card glow-verified">
                <CheckCircle className="w-16 h-16 text-verified mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-verified mb-2">VERIFIED PRODUCT</h2>
                <p className="text-foreground">{result.med.name}</p>
                <p className="text-sm text-muted-foreground mt-1">Batch: {result.med.batch} • {result.med.manufacturer}</p>
              </div>
            )}

            {result.status === 'recalled' && (
              <div className="border-2 border-recalled rounded-xl p-8 text-center bg-card glow-recalled">
                <AlertTriangle className="w-16 h-16 text-recalled mx-auto mb-4 animate-pulse-glow" />
                <h2 className="text-2xl font-bold text-recalled mb-2">RECALLED</h2>
                <p className="text-foreground font-medium">Do not consume this medicine.</p>
                <p className="text-sm text-muted-foreground mt-1">{result.med.name} • Batch: {result.med.batch}</p>
              </div>
            )}

            {result.blocks && result.blocks.length > 0 && (
              <div className="mt-6">
                <button
                  onClick={() => setShowTimeline(!showTimeline)}
                  className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-accent transition-colors text-sm font-medium w-full justify-center"
                >
                  {showTimeline ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  {showTimeline ? 'Hide' : 'View'} Supply Chain
                </button>
                {showTimeline && (
                  <div className="mt-4 animate-fade-in">
                    <BlockchainTimeline blocks={result.blocks} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
