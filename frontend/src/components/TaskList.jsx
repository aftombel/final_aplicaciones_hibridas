function formatearFecha(fecha) {
    if (!fecha) return '-';
    return new Date(fecha).toLocaleDateString('es-AR', { timeZone: 'UTC' });
}

function TaskList({ tasks, onStatusChange, onEdit, onDelete }) {
    if (tasks.length === 0) {
        return (
            <div className="card p-4 text-center text-muted">
                Este proyecto todavia no tiene tareas cargadas.
            </div>
        );
    }

    return (
        <div className="card p-3">
            <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Tarea</th>
                            <th>Descripcion</th>
                            <th>Estado</th>
                            <th>Inicio</th>
                            <th>Fin</th>
                            <th className="text-end">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task, index) => (
                            <tr key={task._id}>
                                <td>{index + 1}</td>
                                <td className="fw-semibold">{task.title}</td>
                                <td>{task.description}</td>
                                <td style={{ minWidth: '145px' }}>
                                    <select
                                        className="form-select form-select-sm"
                                        value={task.taskStatus}
                                        onChange={(e) => onStatusChange(task._id, e.target.value)}
                                    >
                                        <option value="Pendiente">Pendiente</option>
                                        <option value="En curso">En curso</option>
                                        <option value="Cerrado">Cerrado</option>
                                    </select>
                                </td>
                                <td>{formatearFecha(task.startDate)}</td>
                                <td>{formatearFecha(task.endDate)}</td>
                                <td className="text-end">
                                    <div className="d-inline-flex gap-2">
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => onEdit(task)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => onDelete(task._id)}
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export { TaskList };
