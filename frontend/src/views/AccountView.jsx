import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { updateUser, deleteUser } from '../services/userService';

function AccountView() {
    const { user, updateUserSession, logoutSession } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState(user ? user.name : '');
    const [role, setRole] = useState(user ? user.role : 'Programador');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [saving, setSaving] = useState(false);

    async function handleUpdate(e) {
        e.preventDefault();
        setErrorMsg('');
        setSuccessMsg('');

        if (!name.trim() || !role.trim()) {
            setErrorMsg('El nombre y el rol no pueden estar vacios');
            return;
        }

        if (password && password.length < 6) {
            setErrorMsg('La nueva contraseña debe tener al menos 6 caracteres');
            return;
        }

        setSaving(true);
        try {
            const payload = {
                name: name.trim(),
                role: role.trim()
            };
            if (password) {
                payload.password = password;
            }

            const resp = await updateUser(user._id, payload);
            updateUserSession({
                _id: resp.data._id,
                name: resp.data.name,
                email: resp.data.email,
                role: resp.data.role
            });
            setPassword('');
            setSuccessMsg('Datos de tu cuenta actualizados');
        } catch (err) {
            setErrorMsg(err.message);
        } finally {
            setSaving(false);
        }
    }

    async function handleDeleteAccount() {
        if (!window.confirm('¿Seguro que queres eliminar tu cuenta de usuario? Esta accion no se puede deshacer.')) {
            return;
        }
        try {
            await deleteUser(user._id);
            logoutSession();
            navigate('/register');
        } catch (err) {
            setErrorMsg(err.message);
        }
    }

    return (
        <div className="app-wrapper">
            <Nav />
            <main className="container main-content">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card p-4">
                            <h3 className="mb-3">Perfil de Usuario</h3>

                            {errorMsg && (
                                <div className="alert alert-danger py-2">{errorMsg}</div>
                            )}
                            {successMsg && (
                                <div className="alert alert-success py-2">{successMsg}</div>
                            )}

                            <form onSubmit={handleUpdate}>
                                <label className="form-label">Email (no editable)</label>
                                <input
                                    type="email"
                                    className="form-control mb-3"
                                    value={user ? user.email : ''}
                                    disabled
                                />

                                <label className="form-label">Nombre completo</label>
                                <input
                                    type="text"
                                    className="form-control mb-3"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />

                                <label className="form-label">Rol profesional</label>
                                <select
                                    className="form-select mb-3"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option value="Programador">Programador</option>
                                    <option value="Diseñador UX/UI">Diseñador UX/UI</option>
                                    <option value="Project Manager">Project Manager</option>
                                    <option value="QA Tester">QA Tester</option>
                                    <option value="Analista">Analista</option>
                                </select>

                                <label className="form-label">
                                    Nueva contraseña <span className="text-muted small">(opcional)</span>
                                </label>
                                <input
                                    type="password"
                                    className="form-control mb-3"
                                    placeholder="Dejar en blanco para mantener la actual"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={saving}
                                >
                                    {saving ? 'Guardando...' : 'Actualizar mis datos'}
                                </button>
                            </form>

                            <hr className="my-4" />

                            <div className="d-flex justify-content-between align-items-center">
                                <span className="text-muted small">Eliminar mi cuenta del sistema</span>
                                <button
                                    type="button"
                                    onClick={handleDeleteAccount}
                                    className="btn btn-outline-danger btn-sm"
                                >
                                    Eliminar cuenta
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export { AccountView };
