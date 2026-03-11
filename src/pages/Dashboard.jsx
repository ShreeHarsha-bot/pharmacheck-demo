import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../lib/auth';

export default function Dashboard() {
  const user = getCurrentUser();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={`/dashboard/${user.role}`} replace />;
}
