import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const roleLinks = {
  owner: [
    { to: '/owner/add-product', label: 'Add Products', icon: '＋' },
    { to: '/owner/products', label: 'My Products', icon: '📦' },
    { to: '/owner/orders', label: 'Orders', icon: '🛍' },
  ],
  client: [
    { to: '/client/products', label: 'Products', icon: '🏪' },
    { to: '/client/orders', label: 'My Orders', icon: '📋' },
    { to: '/client/cart', label: 'Cart', icon: '🛒' },
  ],
  admin: [
    { to: '/admin/users', label: 'Users', icon: '👥' },
    { to: '/admin/products', label: 'Products', icon: '📦' },
    { to: '/admin/orders', label: 'Orders', icon: '🛍' },
    { to: '/admin/carts', label: 'Carts', icon: '🛒' },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const links = roleLinks[user?.role] || [];

  return (
    <nav className="navbar">
      <a className="navbar-brand" href="#">
        <div className="navbar-logo">S</div>
        Shopora
      </a>

      <div className="navbar-links">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span>{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </div>

      <div className="navbar-right">
        <div className="user-chip">
          <div className="user-avatar">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <span style={{ fontSize: 13, fontWeight: 500 }}>{user?.name}</span>
          <span className={`badge badge-${user?.role === 'admin' ? 'orange' : user?.role === 'owner' ? 'purple' : 'pink'}`}>
            {user?.role}
          </span>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
