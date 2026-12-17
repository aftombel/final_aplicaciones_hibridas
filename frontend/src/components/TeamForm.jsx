import { useState, useEffect } from 'react';

function TeamForm({ users, editingTeam, onSave, onCancel }) {
    const [teamName, setTeamName] = useState('');
    const [description, setDescription] = useState('');
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [errorMsg, setErrorMsg] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (editingTeam) {
            setTeamName(editingTeam.teamName || '');
            setDescription(editingTeam.description || '');
            const ids = (editingTeam.teamMembers || []).map((m) =>
                typeof m === 'object' ? m._id : m
            );
            setSelectedMembers(ids);
            setErrorMsg('');
        } else {
            setTeamName('');
            setDescription('');
            setSelectedMembers([]);
            setErrorMsg('');
        }
    }, [editingTeam]);

    function toggleMember(userId) {
        if (selectedMembers.includes(userId)) {
            setSelectedMembers(selectedMembers.filter((id) => id !== userId));
        } else {
            setSelectedMembers([...selectedMembers, userId]);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErrorMsg('');

        if (!teamName.trim()) {
            setErrorMsg('El nombre del equipo es obligatorio');
            return;
        }

        setSaving(true);
        try {
            await onSave({
                teamName: teamName.trim(),
                description: description.trim(),
                teamMembers: selectedMembers
            });
            if (!editingTeam) {
                setTeamName('');
                setDescription('');
                setSelectedMembers([]);
            }
        } catch (err) {
            setErrorMsg(err.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="card p-4 mb-4">
            <h5 className="mb-3">
                {editingTeam ? 'Editar equipo' : 'Crear nuevo equipo'}
            </h5>

            {errorMsg && (
                <div className="alert alert-danger py-2">{errorMsg}</div>
            )}

            <div className="row g-3">
                <div className="col-md-5">
                    <label className="form-label">Nombre del equipo *</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Ej: Equipo Desarrollo Web"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                    />

                    <label className="form-label mt-3">Descripcion</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Especialidad o area del equipo"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="col-md-7">
                    <label className="form-label">
                        Integrantes ({selectedMembers.length} seleccionados)
                    </label>
                    <div className="member-check-list">
                        {users.length === 0 ? (
                            <p className="text-muted small mb-0">No hay usuarios disponibles.</p>
                        ) : (
                            users.map((u) => (
                                <div className="form-check py-1" key={u._id}>
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id={`member-${u._id}`}
                                        checked={selectedMembers.includes(u._id)}
                                        onChange={() => toggleMember(u._id)}
                                    />
                                    <label className="form-check-label" htmlFor={`member-${u._id}`}>
                                        {u.name} <span className="text-muted small">({u.email} - {u.role})</span>
                                    </label>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            <div className="d-flex gap-2 mt-3">
                <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'Guardando...' : (editingTeam ? 'Guardar cambios' : 'Crear equipo')}
                </button>
                {editingTeam && (
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={onCancel}
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}

export { TeamForm };
