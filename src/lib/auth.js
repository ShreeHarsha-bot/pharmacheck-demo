const USER_KEY = 'pharmacheck_user';

const DEMO_ACCOUNTS = [
  { email: 'manufacturer@pharmacheck.com', password: '1234', role: 'manufacturer', name: 'PharmaCorp Mfg.' },
  { email: 'wholesaler@pharmacheck.com', password: '1234', role: 'wholesaler', name: 'MedSupply Wholesale' },
  { email: 'chemist@pharmacheck.com', password: '1234', role: 'chemist', name: 'HealthFirst Pharmacy' },
];

export function login(email, password) {
  const account = DEMO_ACCOUNTS.find(a => a.email === email && a.password === password);
  if (!account) return null;
  const user = { email: account.email, role: account.role, name: account.name };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem(USER_KEY);
}

export function getCurrentUser() {
  const data = localStorage.getItem(USER_KEY);
  return data ? JSON.parse(data) : null;
}
