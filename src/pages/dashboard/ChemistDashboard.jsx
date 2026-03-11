import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { addBlock, getLastAction, isRecalled } from '../../lib/blockchain';
import { getCurrentUser } from '../../lib/auth';
import { PackageCheck, ShoppingCart } from 'lucide-react';

export default function ChemistDashboard() {
  const user = getCurrentUser();
  const [tab, setTab] = useState('receive');
  const [receiveIds, setReceiveIds] = useState('');
  const [receiveResult, setReceiveResult] = useState('');
  const [sellIds, setSellIds] = useState('');
  const [sellResult, setSellResult] = useState('');

  const processIds = (ids, expectedAction, newAction) => {
    const list = ids.split(',').map(s => s.trim()).filter(Boolean);
    const results = [];
    list.forEach(id => {
      if (isRecalled(id)) {
        results.push(`${id}: ✗ RECALLED`);
        return;
      }
      const last = getLastAction(id);
      if (last === expectedAction) {
        addBlock(newAction, 'Chemist', user.name, id);
        results.push(`${id}: ✓ ${newAction}`);
      } else {
        results.push(`${id}: ✗ Invalid state (${last || 'not found'})`);
      }
    });
    return results.join('\n');
  };

  const handleReceive = (e) => {
    e.preventDefault();
    setReceiveResult(processIds(receiveIds, 'Shipped to Chemist', 'Received by Chemist'));
    setReceiveIds('');
  };

  const handleSell = (e) => {
    e.preventDefault();
    setSellResult(processIds(sellIds, 'Received by Chemist', 'Sold to Customer'));
    setSellIds('');
  };

  const tabs = [
    { id: 'receive', label: 'Receive Shipment', icon: PackageCheck },
    { id: 'sell', label: 'Sell to Customer', icon: ShoppingCart },
  ];

  return (
    <DashboardLayout role="chemist">
      <h1 className="text-2xl font-bold text-foreground mb-6">Chemist Dashboard</h1>

      <div className="flex gap-2 mb-6">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}>
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'receive' && (
        <div className="bg-card border border-border rounded-xl p-6 animate-fade-in">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Receive from Wholesaler</h2>
          <form onSubmit={handleReceive} className="space-y-4 max-w-md">
            <input value={receiveIds} onChange={e => setReceiveIds(e.target.value)} placeholder="NFC IDs (comma-separated)" required className="w-full px-4 py-2.5 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            <button type="submit" className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">Confirm Receipt</button>
          </form>
          {receiveResult && <pre className="mt-4 p-4 bg-secondary rounded-lg text-sm text-secondary-foreground whitespace-pre-wrap font-mono">{receiveResult}</pre>}
        </div>
      )}

      {tab === 'sell' && (
        <div className="bg-card border border-border rounded-xl p-6 animate-fade-in">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Sell to Customer</h2>
          <form onSubmit={handleSell} className="space-y-4 max-w-md">
            <input value={sellIds} onChange={e => setSellIds(e.target.value)} placeholder="NFC IDs (comma-separated)" required className="w-full px-4 py-2.5 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            <button type="submit" className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">Confirm Sale</button>
          </form>
          {sellResult && <pre className="mt-4 p-4 bg-secondary rounded-lg text-sm text-secondary-foreground whitespace-pre-wrap font-mono">{sellResult}</pre>}
        </div>
      )}
    </DashboardLayout>
  );
}
