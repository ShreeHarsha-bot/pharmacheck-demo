import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import BlockchainTimeline from '../../components/BlockchainTimeline';
import { createMedicineBatch, addBlock, getLastAction, getBlocksByNfcId, getAllMedicines, recallMedicine, recallBatch, isRecalled } from '../../lib/blockchain';
import { getCurrentUser } from '../../lib/auth';
import { Plus, Truck, AlertTriangle, Search, Package, Ban } from 'lucide-react';

export default function ManufacturerDashboard() {
  const user = getCurrentUser();
  const [tab, setTab] = useState('create');
  const [medName, setMedName] = useState('');
  const [batch, setBatch] = useState('');
  const [units, setUnits] = useState(1);
  const [createdIds, setCreatedIds] = useState([]);

  const [shipIds, setShipIds] = useState('');
  const [shipResult, setShipResult] = useState('');

  const [recallId, setRecallId] = useState('');
  const [recallBatchNum, setRecallBatchNum] = useState('');
  const [recallResult, setRecallResult] = useState('');

  const [ledgerId, setLedgerId] = useState('');
  const [ledgerBlocks, setLedgerBlocks] = useState(null);

  const [, setRefresh] = useState(0);

  const handleCreate = (e) => {
    e.preventDefault();
    const ids = createMedicineBatch(medName, batch, user.name, parseInt(units));
    setCreatedIds(ids);
    setMedName(''); setBatch(''); setUnits(1);
    setRefresh(r => r + 1);
  };

  const handleShip = (e) => {
    e.preventDefault();
    const ids = shipIds.split(',').map(s => s.trim()).filter(Boolean);
    const results = [];
    ids.forEach(id => {
      const last = getLastAction(id);
      if (last === 'Manufactured') {
        addBlock('Shipped to Wholesaler', 'Manufacturer', user.name, id);
        results.push(`${id}: ✓ Shipped`);
      } else {
        results.push(`${id}: ✗ Invalid state (${last || 'not found'})`);
      }
    });
    setShipResult(results.join('\n'));
    setShipIds('');
    setRefresh(r => r + 1);
  };

  const handleRecallSingle = () => {
    if (!recallId) return;
    recallMedicine(recallId);
    setRecallResult(`${recallId} has been recalled.`);
    setRecallId('');
    setRefresh(r => r + 1);
  };

  const handleRecallBatch = () => {
    if (!recallBatchNum) return;
    const count = recallBatch(recallBatchNum);
    setRecallResult(`${count} medicines from batch "${recallBatchNum}" recalled.`);
    setRecallBatchNum('');
    setRefresh(r => r + 1);
  };

  const handleLedger = (e) => {
    e.preventDefault();
    setLedgerBlocks(getBlocksByNfcId(ledgerId));
  };

  const medicines = getAllMedicines().filter(m => m.manufacturer === user?.name).slice(-20).reverse();

  const tabs = [
    { id: 'create', label: 'Create', icon: Plus },
    { id: 'ship', label: 'Ship', icon: Truck },
    { id: 'recall', label: 'Recall', icon: AlertTriangle },
    { id: 'ledger', label: 'Ledger', icon: Search },
  ];

  return (
    <DashboardLayout role="manufacturer">
      <h1 className="text-2xl font-bold text-foreground mb-6">Manufacturer Dashboard</h1>

      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'create' && (
        <div className="bg-card border border-border rounded-xl p-6 animate-fade-in">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Create Medicine Batch</h2>
          <form onSubmit={handleCreate} className="space-y-4 max-w-md">
            <input value={medName} onChange={e => setMedName(e.target.value)} placeholder="Medicine Name" required className="w-full px-4 py-2.5 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            <input value={batch} onChange={e => setBatch(e.target.value)} placeholder="Batch Number" required className="w-full px-4 py-2.5 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            <input type="number" min="1" value={units} onChange={e => setUnits(e.target.value)} placeholder="Units" required className="w-full px-4 py-2.5 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            <button type="submit" className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">
              Create Batch
            </button>
          </form>
          {createdIds.length > 0 && (
            <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-sm font-medium text-primary mb-2">Created {createdIds.length} medicines:</p>
              <div className="flex flex-wrap gap-2">
                {createdIds.map(id => (
                  <span key={id} className="px-2 py-1 bg-primary/20 text-primary text-xs font-mono rounded">{id}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'ship' && (
        <div className="bg-card border border-border rounded-xl p-6 animate-fade-in">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Ship to Wholesaler</h2>
          <form onSubmit={handleShip} className="space-y-4 max-w-md">
            <input value={shipIds} onChange={e => setShipIds(e.target.value)} placeholder="NFC IDs (comma-separated)" required className="w-full px-4 py-2.5 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            <button type="submit" className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">
              Ship
            </button>
          </form>
          {shipResult && <pre className="mt-4 p-4 bg-secondary rounded-lg text-sm text-secondary-foreground whitespace-pre-wrap font-mono">{shipResult}</pre>}
        </div>
      )}

      {tab === 'recall' && (
        <div className="bg-card border border-border rounded-xl p-6 animate-fade-in">
          <h2 className="text-lg font-semibold mb-4 text-foreground">Recall Products</h2>
          <div className="space-y-6 max-w-md">
            <div className="space-y-3">
              <label className="text-sm font-medium text-secondary-foreground">By NFC ID</label>
              <div className="flex gap-2">
                <input value={recallId} onChange={e => setRecallId(e.target.value)} placeholder="NFC-0001" className="flex-1 px-4 py-2.5 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                <button onClick={handleRecallSingle} className="px-4 py-2.5 bg-destructive text-destructive-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">Recall</button>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium text-secondary-foreground">By Batch</label>
              <div className="flex gap-2">
                <input value={recallBatchNum} onChange={e => setRecallBatchNum(e.target.value)} placeholder="BATCH-001" className="flex-1 px-4 py-2.5 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                <button onClick={handleRecallBatch} className="px-4 py-2.5 bg-destructive text-destructive-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">Recall Batch</button>
              </div>
            </div>
          </div>
          {recallResult && <p className="mt-4 text-sm text-recalled font-medium">{recallResult}</p>}
        </div>
      )}

      {tab === 'ledger' && (
        <div className="bg-card border border-border rounded-xl p-6 animate-fade-in">
          <h2 className="text-lg font-semibold mb-4 text-foreground">View Ledger</h2>
          <form onSubmit={handleLedger} className="flex gap-2 max-w-md mb-6">
            <input value={ledgerId} onChange={e => setLedgerId(e.target.value)} placeholder="Enter NFC ID" required className="flex-1 px-4 py-2.5 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            <button type="submit" className="px-4 py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">Search</button>
          </form>
          {ledgerBlocks && <BlockchainTimeline blocks={ledgerBlocks} />}
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Medicines</h2>
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left px-4 py-3 text-muted-foreground font-medium">NFC ID</th>
                  <th className="text-left px-4 py-3 text-muted-foreground font-medium">Name</th>
                  <th className="text-left px-4 py-3 text-muted-foreground font-medium">Batch</th>
                  <th className="text-left px-4 py-3 text-muted-foreground font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {medicines.map(m => (
                  <tr key={m.nfcId} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-primary">{m.nfcId}</td>
                    <td className="px-4 py-3 text-foreground">{m.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{m.batch}</td>
                    <td className="px-4 py-3">
                      {m.recalled ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-recalled/10 text-recalled">
                          <Ban className="w-3 h-3" /> Recalled
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-verified/10 text-verified">
                          <Package className="w-3 h-3" /> Active
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
                {medicines.length === 0 && (
                  <tr><td colSpan="4" className="px-4 py-8 text-center text-muted-foreground">No medicines created yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
