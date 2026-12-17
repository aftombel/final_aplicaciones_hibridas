import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { loginUser } from '../services/userService';
import { useAuth } from '../context/AuthContext';

function LoginView() {
    const { isAuthenticated, loginSession } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [loading, setLoading] = useState(false);

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    async function handlerLogin(e) {
        e.preventDefault();
        setErrorMsg('');

        if (!email.trim() || !password) {
            setErrorMsg('Completa email y contraseña para ingresar');
            return;
        }

        setLoading(true);
        try {
            const resp = await loginUser({ email: email.trim(), password });
            loginSession(resp.token, resp.user);
            navigate('/');
        } catch (err) {
            setErrorMsg(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="app-wrapper">
            <Nav />
            <main className="container main-content">
                <div className="row justify-content-center mt-4">
                    <div className="col-md-5">
                        <form onSubmit={handlerLogin} className="card p-4">
                            <h3 className="mb-3 text-center">Ingresar a mi cuenta</h3>

                            {errorMsg && (
                                <div className="alert alert-danger py-2">{errorMsg}</div>
                            )}

                            <label className="form-label">Email</label>
                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-control mb-3"
                                type="email"
                                placeholder="correo@ejemplo.com"
                            />

                            <label className="form-label">Contraseña</label>
                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="form-control mb-3"
                                type="password"
                                placeholder="Tu contraseña"
                            />

                            <button
                                className="btn btn-success w-100 mt-1"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? 'Ingresando...' : 'Ingresar'}
                            </button>

                            <p className="text-center mt-3 mb-0 small">
                                ¿No tenes cuenta? <Link to="/register">Crear cuenta</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export { LoginView };
