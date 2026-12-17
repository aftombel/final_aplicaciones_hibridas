function TeamList({ teams, onEdit, onDelete }) {
    if (teams.length === 0) {
        return (
            <div className="card p-4 text-center text-muted">
                Todavia no hay equipos creados.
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
                            <th>Equipo</th>
                            <th>Descripcion</th>
                            <th>Integrantes</th>
                            <th className="text-end">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teams.map((team, index) => (
                            <tr key={team._id}>
                                <td>{index + 1}</td>
                                <td className="fw-semibold">{team.teamName}</td>
                                <td>{team.description || '-'}</td>
                                <td>
                                    {team.teamMembers && team.teamMembers.length > 0 ? (
                                        <div className="d-flex flex-wrap gap-1">
                                            {team.teamMembers.map((member) => (
                                                <span
                                                    key={member._id}
                                                    className="badge bg-light text-dark border"
                                                >
                                                    {member.name} ({member.role})
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <span className="text-muted">Sin miembros asignados</span>
                                    )}
                                </td>
                                <td className="text-end">
                                    <div className="d-inline-flex gap-2">
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => onEdit(team)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => onDelete(team._id)}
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

export { TeamList };
