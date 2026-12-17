import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Nav() {
    const { user, isAuthenticated, logoutSession } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    function handleLogout() {
        logoutSession();
        navigate('/login');
    }

    function linkClass(path) {
        return location.pathname === path ? 'nav-link active fw-semibold' : 'nav-link';
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow-sm">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    Gestor de Proyectos
                </Link>

                <div className="d-flex flex-wrap align-items-center justify-content-between flex-grow-1 ms-3">
                    {isAuthenticated ? (
                        <>
                            <ul className="navbar-nav me-auto flex-row gap-3">
                                <li className="nav-item">
                                    <Link className={linkClass('/')} to="/">Proyectos</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className={linkClass('/teams')} to="/teams">Equipos</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className={linkClass('/account')} to="/account">Mi Cuenta</Link>
                                </li>
                            </ul>

                            <div className="d-flex align-items-center gap-3 text-light">
                                {user && (
                                    <span className="small">
                                        {user.name} <span className="badge bg-secondary ms-1">{user.role}</span>
                                    </span>
                                )}
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="btn btn-outline-light btn-sm"
                                >
                                    Cerrar sesion
                                </button>
                            </div>
                        </>
                    ) : (
                        <ul className="navbar-nav ms-auto flex-row gap-3">
                            <li className="nav-item">
                                <Link className={linkClass('/login')} to="/login">Ingresar</Link>
                            </li>
                            <li className="nav-item">
                                <Link className={linkClass('/register')} to="/register">Crear cuenta</Link>
                            </li>
                        </ul>
                    )}
                </div>
            </div>
        </nav>
    );
}

export { Nav };
