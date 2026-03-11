import { Navigate, useNavigate, Link } from 'react-router-dom';
import { getCurrentUser, logout } from '../lib/auth';
import { Shield, LogOut, User, Home } from 'lucide-react';

const roleBadgeColors = {
  manufacturer: 'bg-primary/20 text-primary',
  wholesaler: 'bg-chain/20 text-chain',
  chemist: 'bg-verified/20 text-verified',
};

export default function DashboardLayout({ children, role }) {
  const user = getCurrentUser();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to="/dashboard" replace />;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <Shield className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold text-foreground">PharmaCheck</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${roleBadgeColors[user.role] || ''}`}>
              {user.role}
            </span>
            <div className="flex items-center gap-2 text-sm text-secondary-foreground">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">{user.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>
    </div>
  );
}
