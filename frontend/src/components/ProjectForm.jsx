import { useState, useEffect } from 'react';

function formatearFechaInput(fecha) {
    if (!fecha) return '';
    return new Date(fecha).toISOString().split('T')[0];
}

function ProjectForm({ teams, editingProject, onSave, onCancel }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [projectStatus, setProjectStatus] = useState('Pendiente');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [teamId, setTeamId] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [saving, setSaving] = useState(false);

    // Cuando selecciono un proyecto para editar cargo sus valores en los inputs
    useEffect(() => {
        if (editingProject) {
            setName(editingProject.name || '');
            setDescription(editingProject.description || '');
            setProjectStatus(editingProject.projectStatus || 'Pendiente');
            setStartDate(formatearFechaInput(editingProject.startDate));
            setEndDate(formatearFechaInput(editingProject.endDate));
            const currentTeam = editingProject.teamId
                ? (typeof editingProject.teamId === 'object' ? editingProject.teamId._id : editingProject.teamId)
                : '';
            setTeamId(currentTeam || '');
            setErrorMsg('');
        } else {
            limpiarCampos();
        }
    }, [editingProject]);

    function limpiarCampos() {
        setName('');
        setDescription('');
        setProjectStatus('Pendiente');
        setStartDate(formatearFechaInput(new Date()));
        setEndDate('');
        setTeamId('');
        setErrorMsg('');
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErrorMsg('');

        if (!name.trim() || !description.trim()) {
            setErrorMsg('Debes completar el nombre y la descripcion del proyecto');
            return;
        }

        if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
            setErrorMsg('La fecha de fin no puede ser menor a la fecha de inicio');
            return;
        }

        setSaving(true);
        try {
            await onSave({
                name: name.trim(),
                description: description.trim(),
                projectStatus,
                startDate: startDate || undefined,
                endDate: endDate || null,
                teamId: teamId || null
            });
            if (!editingProject) {
                limpiarCampos();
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
                {editingProject ? 'Editar proyecto' : 'Nuevo proyecto'}
            </h5>

            {errorMsg && (
                <div className="alert alert-danger py-2">{errorMsg}</div>
            )}

            <div className="row g-3">
                <div className="col-md-6">
                    <label className="form-label">Nombre del proyecto *</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Ej: Rediseño Web E-commerce"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="col-md-3">
                    <label className="form-label">Estado</label>
                    <select
                        className="form-select"
                        value={projectStatus}
                        onChange={(e) => setProjectStatus(e.target.value)}
                    >
                        <option value="Pendiente">Pendiente</option>
                        <option value="En curso">En curso</option>
                        <option value="Cerrado">Cerrado</option>
                    </select>
                </div>

                <div className="col-md-3">
                    <label className="form-label">Equipo asignado</label>
                    <select
                        className="form-select"
                        value={teamId}
                        onChange={(e) => setTeamId(e.target.value)}
                    >
                        <option value="">Sin equipo</option>
                        {teams.map((team) => (
                            <option key={team._id} value={team._id}>
                                {team.teamName}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-md-6">
                    <label className="form-label">Descripcion *</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Breve alcance del proyecto"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="col-md-3">
                    <label className="form-label">Fecha de inicio</label>
                    <input
                        type="date"
                        className="form-control"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                </div>

                <div className="col-md-3">
                    <label className="form-label">Fecha de entrega</label>
                    <input
                        type="date"
                        className="form-control"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                </div>
            </div>

            <div className="d-flex gap-2 mt-3">
                <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'Guardando...' : (editingProject ? 'Guardar cambios' : 'Crear proyecto')}
                </button>
                {editingProject && (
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

export { ProjectForm };
