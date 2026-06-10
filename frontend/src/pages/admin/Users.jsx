import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../utils/api';
import { useToast } from '../../context/ToastContext';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    api.get('/admin/users')
      .then(({ data }) => setUsers(data))
      .catch(() => toast('Failed to load users', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const owners = users.filter(u => u.role === 'owner');
  const clients = users.filter(u => u.role === 'client');

  if (loading) return <div className="page-wrapper"><Navbar /><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="content-area">
        <div className="page-header">
          <h2>All Users</h2>
          <p>Platform user management overview</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{users.length}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: 'var(--purple)' }}>
            <div className="stat-value">{owners.length}</div>
            <div className="stat-label">Owners / Sellers</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: 'var(--green)' }}>
            <div className="stat-value">{clients.length}</div>
            <div className="stat-label">Clients / Shoppers</div>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={user._id}>
                  <td style={{ color: 'var(--gray)', fontSize: 13 }}>{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--pink), var(--purple))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontSize: 13, fontWeight: 700
                      }}>{user.name[0].toUpperCase()}</div>
                      <span style={{ fontWeight: 500 }}>{user.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--gray)', fontSize: 13 }}>{user.email}</td>
                  <td>
                    <span className={`badge badge-${user.role === 'owner' ? 'purple' : 'pink'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td style={{ fontSize: 13, color: 'var(--gray)' }}>
                    {new Date(user.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit', month: 'short', year: 'numeric'
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
