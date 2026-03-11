import { Link } from 'react-router-dom';
import { Shield, ScanLine, FlaskConical, Truck, Pill, ShoppingCart, ArrowRight, CheckCircle } from 'lucide-react';

const steps = [
  { icon: FlaskConical, label: 'Manufacturer', desc: 'Creates & ships medicine' },
  { icon: Truck, label: 'Wholesaler', desc: 'Receives & distributes' },
  { icon: Pill, label: 'Chemist', desc: 'Receives & sells to customer' },
  { icon: ShoppingCart, label: 'Consumer', desc: 'Verifies authenticity' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary hover:scale-105" />
            <span className="text-lg font-bold text-foreground">PharmaCheck</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/verify" className="px-4 py-2 text-sm font-medium text-secondary-foreground hover:text-foreground transition-colors">
              Verify Medicine
            </Link>
            <Link to="/login" className="px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity">
              Sign In
            </Link>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24 text-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 hover:scale-105">
            <CheckCircle className="w-4 h-4" /> Blockchain-Verified Supply Chain
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-foreground leading-tight mb-6">
            Trust Every<br />
            <span className="text-primary">Medicine You Take</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            PharmaCheck tracks medicines from manufacturer to consumer using blockchain simulation. Verify authenticity instantly with NFC.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/verify" className="flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 hover:bg-slate-100 transition-opacity text-lg glow-primary">
              <ScanLine className="w-5 h-5" /> Verify Medicine
            </Link>
            <Link to="/login" className="flex items-center gap-2 px-8 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-accent transition-colors text-lg">
              Dashboard <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        <h2 className="text-2xl font-bold text-foreground text-center mb-12">Supply Chain Flow</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.label} className="relative bg-card border border-border rounded-xl p-6 text-center animate-fade-in hover:scale-105" style={{ animationDelay: `${i * 100}ms` }}>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-primary/40" />
                </div>
              )}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{step.label}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>PharmaCheck — Pharmaceutical Supply Chain Verification System</p>
      </footer>
    </div>
  );
}
