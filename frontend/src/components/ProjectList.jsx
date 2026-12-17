import { Link } from 'react-router-dom';

function obtenerClaseEstado(status) {
    if (status === 'En curso') return 'badge bg-primary status-badge';
    if (status === 'Cerrado') return 'badge bg-success status-badge';
    return 'badge bg-warning text-dark status-badge';
}

function formatearFecha(fecha) {
    if (!fecha) return '-';
    return new Date(fecha).toLocaleDateString('es-AR', { timeZone: 'UTC' });
}

function ProjectList({ projects, onEdit, onDelete }) {
    if (projects.length === 0) {
        return (
            <div className="card p-4 text-center text-muted">
                No hay proyectos cargados para mostrar.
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
                            <th>Proyecto</th>
                            <th>Descripcion</th>
                            <th>Equipo</th>
                            <th>Estado</th>
                            <th>Entrega</th>
                            <th className="text-end">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.map((project, index) => (
                            <tr key={project._id}>
                                <td>{index + 1}</td>
                                <td className="fw-semibold">{project.name}</td>
                                <td>{project.description}</td>
                                <td>
                                    {project.teamId && project.teamId.teamName
                                        ? project.teamId.teamName
                                        : <span className="text-muted">Sin asignar</span>}
                                </td>
                                <td>
                                    <span className={obtenerClaseEstado(project.projectStatus)}>
                                        {project.projectStatus}
                                    </span>
                                </td>
                                <td>{formatearFecha(project.endDate)}</td>
                                <td className="text-end">
                                    <div className="d-inline-flex gap-2">
                                        <Link
                                            to={`/project-tasks/${project._id}`}
                                            className="btn btn-sm btn-outline-dark"
                                        >
                                            Tareas
                                        </Link>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => onEdit(project)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => onDelete(project._id)}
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

export { ProjectList };
