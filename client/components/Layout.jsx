import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../src/auth/AuthContext';

export default function Layout() {
  const { user, isAuthenticated, isAdmin, signout } = useAuth();
  const navigate = useNavigate();

  const handleSignout = async () => {
    // Leave the current page first so an admin-only page does not bounce to Sign In.
    navigate('/');
    await signout();
  };

  return (
    <div>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="My Portfolio home">
          <img src="/images/portfolio-logo.webp" alt="Portfolio logo" width="54" height="54" />
          <span>My Portfolio</span>
        </Link>

        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About me</NavLink>
          <NavLink to="/education">Education</NavLink>
          <NavLink to="/project">Projects</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          {isAdmin && <NavLink to="/messages">Messages</NavLink>}

          <span className="nav-auth">
            {isAuthenticated ? (
              <>
                <span className="nav-user">
                  {user.name}
                  {isAdmin && <span className="admin-badge">Admin</span>}
                </span>
                <button className="button secondary-button nav-button" type="button" onClick={handleSignout}>
                  Sign out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/signin">Sign in</NavLink>
                <Link className="button primary-button nav-button" to="/signup">
                  Sign up
                </Link>
              </>
            )}
          </span>
        </nav>
      </header>

      <hr />
    </div>
  );
}
