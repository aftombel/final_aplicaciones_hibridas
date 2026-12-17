import { useState, useEffect } from 'react';

function formatearFechaInput(fecha) {
    if (!fecha) return '';
    return new Date(fecha).toISOString().split('T')[0];
}

function TaskForm({ editingTask, onSave, onCancel }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [taskStatus, setTaskStatus] = useState('Pendiente');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title || '');
            setDescription(editingTask.description || '');
            setTaskStatus(editingTask.taskStatus || 'Pendiente');
            setStartDate(formatearFechaInput(editingTask.startDate));
            setEndDate(formatearFechaInput(editingTask.endDate));
            setErrorMsg('');
        } else {
            limpiarCampos();
        }
    }, [editingTask]);

    function limpiarCampos() {
        setTitle('');
        setDescription('');
        setTaskStatus('Pendiente');
        setStartDate(formatearFechaInput(new Date()));
        setEndDate('');
        setErrorMsg('');
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErrorMsg('');

        if (!title.trim() || !description.trim()) {
            setErrorMsg('El titulo y la descripcion de la tarea son obligatorios');
            return;
        }

        if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
            setErrorMsg('La fecha de fin no puede ser menor a la fecha de inicio');
            return;
        }

        setSaving(true);
        try {
            await onSave({
                title: title.trim(),
                description: description.trim(),
                taskStatus,
                startDate: startDate || undefined,
                endDate: endDate || null
            });
            if (!editingTask) {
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
                {editingTask ? 'Editar tarea' : 'Agregar nueva tarea'}
            </h5>

            {errorMsg && (
                <div className="alert alert-danger py-2">{errorMsg}</div>
            )}

            <div className="row g-3">
                <div className="col-md-5">
                    <label className="form-label">Titulo *</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Ej: Diseñar modelo de base de datos"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="col-md-3">
                    <label className="form-label">Estado</label>
                    <select
                        className="form-select"
                        value={taskStatus}
                        onChange={(e) => setTaskStatus(e.target.value)}
                    >
                        <option value="Pendiente">Pendiente</option>
                        <option value="En curso">En curso</option>
                        <option value="Cerrado">Cerrado</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label">Inicio</label>
                    <input
                        type="date"
                        className="form-control"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                </div>

                <div className="col-md-2">
                    <label className="form-label">Fin</label>
                    <input
                        type="date"
                        className="form-control"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                </div>

                <div className="col-12">
                    <label className="form-label">Descripcion *</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Detalle de lo que hay que resolver"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
            </div>

            <div className="d-flex gap-2 mt-3">
                <button type="submit" className="btn btn-success" disabled={saving}>
                    {saving ? 'Guardando...' : (editingTask ? 'Actualizar tarea' : 'Crear tarea')}
                </button>
                {editingTask && (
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

export { TaskForm };
