import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { userInfo, logout } = useAuth();
  const { itemsCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-custom flex items-center justify-between py-4">
        <Link to="/" className="text-2xl font-bold tracking-tight">
          Kish Collection
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/cart">Cart ({itemsCount})</NavLink>
          {userInfo ? (
            <>
              {userInfo.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
              <button onClick={logout} className="cursor-pointer">Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;