import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { registerUser } from '../services/userService';
import { useAuth } from '../context/AuthContext';

function RegisterView() {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('Programador');
    const [pass1, setPass1] = useState('');
    const [pass2, setPass2] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [loading, setLoading] = useState(false);

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    async function handlerRegister(e) {
        e.preventDefault();
        setErrorMsg('');
        setSuccessMsg('');

        if (!name.trim() || !email.trim() || !role.trim() || !pass1 || !pass2) {
            setErrorMsg('Todos los campos son obligatorios');
            return;
        }

        if (pass1.length < 6) {
            setErrorMsg('La contraseña debe tener al menos 6 caracteres');
            return;
        }

        // Valido que las dos contraseñas coincidan antes de guardar
        if (pass1 !== pass2) {
            setErrorMsg('Las contraseñas ingresadas no coinciden');
            return;
        }

        setLoading(true);
        try {
            await registerUser({
                name: name.trim(),
                email: email.trim(),
                role: role.trim(),
                password: pass1
            });
            setSuccessMsg('Cuenta creada con exito. Redirigiendo al login...');
            setTimeout(() => navigate('/login'), 1200);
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
                <div className="row justify-content-center mt-3">
                    <div className="col-md-6">
                        <form onSubmit={handlerRegister} className="card p-4">
                            <h3 className="mb-3 text-center">Crear cuenta</h3>

                            {errorMsg && (
                                <div className="alert alert-danger py-2">{errorMsg}</div>
                            )}
                            {successMsg && (
                                <div className="alert alert-success py-2">{successMsg}</div>
                            )}

                            <label className="form-label">Nombre completo</label>
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="form-control mb-3"
                                type="text"
                                placeholder="Ej: Andres Tombel"
                            />

                            <label className="form-label">Email</label>
                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-control mb-3"
                                type="email"
                                placeholder="correo@ejemplo.com"
                            />

                            <label className="form-label">Rol profesional</label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="form-select mb-3"
                            >
                                <option value="Programador">Programador</option>
                                <option value="Diseñador UX/UI">Diseñador UX/UI</option>
                                <option value="Project Manager">Project Manager</option>
                                <option value="QA Tester">QA Tester</option>
                                <option value="Analista">Analista</option>
                            </select>

                            <div className="row">
                                <div className="col-md-6">
                                    <label className="form-label">Contraseña</label>
                                    <input
                                        value={pass1}
                                        onChange={(e) => setPass1(e.target.value)}
                                        className="form-control mb-3"
                                        type="password"
                                        placeholder="Minimo 6 caracteres"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Repetir contraseña</label>
                                    <input
                                        value={pass2}
                                        onChange={(e) => setPass2(e.target.value)}
                                        className="form-control mb-3"
                                        type="password"
                                        placeholder="Repeti la contraseña"
                                    />
                                </div>
                            </div>

                            <button
                                className="btn btn-success w-100 mt-1"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? 'Registrando...' : 'Registrarme'}
                            </button>

                            <p className="text-center mt-3 mb-0 small">
                                ¿Ya tenes cuenta? <Link to="/login">Ingresar</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export { RegisterView };
