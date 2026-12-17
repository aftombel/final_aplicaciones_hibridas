import { useState, useEffect } from 'react';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { ProjectForm } from '../components/ProjectForm';
import { ProjectList } from '../components/ProjectList';
import {
    getProjects,
    createProject,
    updateProject,
    deleteProject
} from '../services/projectService';
import { getTeams } from '../services/teamService';

function HomeView() {
    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);
    const [editingProject, setEditingProject] = useState(null);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [loading, setLoading] = useState(true);
    const [feedback, setFeedback] = useState('');

    useEffect(() => {
        cargarDatos();
    }, []);

    async function cargarDatos() {
        setLoading(true);
        try {
            const [projResp, teamsResp] = await Promise.all([
                getProjects(),
                getTeams()
            ]);
            setProjects(projResp.data || []);
            setTeams(teamsResp.data || []);
        } catch (err) {
            setFeedback(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleSaveProject(projectData) {
        setFeedback('');
        if (editingProject) {
            const resp = await updateProject(editingProject._id, projectData);
            setProjects(projects.map((p) => (p._id === editingProject._id ? resp.data : p)));
            setEditingProject(null);
            setFeedback('Proyecto actualizado correctamente');
        } else {
            const resp = await createProject(projectData);
            setProjects([resp.data, ...projects]);
            setFeedback('Proyecto creado correctamente');
        }
    }

    async function handleDeleteProject(projectId) {
        if (!window.confirm('¿Seguro que queres eliminar este proyecto y todas sus tareas?')) {
            return;
        }
        try {
            await deleteProject(projectId);
            setProjects(projects.filter((p) => p._id !== projectId));
            if (editingProject && editingProject._id === projectId) {
                setEditingProject(null);
            }
            setFeedback('Proyecto eliminado');
        } catch (err) {
            setFeedback(err.message);
        }
    }

    // Filtro por buscador y por estado
    const proyectosFiltrados = projects.filter((p) => {
        const coincideTexto =
            p.name.toLowerCase().includes(searchText.toLowerCase()) ||
            p.description.toLowerCase().includes(searchText.toLowerCase());
        const coincideEstado = statusFilter ? p.projectStatus === statusFilter : true;
        return coincideTexto && coincideEstado;
    });

    const totalPendientes = projects.filter((p) => p.projectStatus === 'Pendiente').length;
    const totalEnCurso = projects.filter((p) => p.projectStatus === 'En curso').length;
    const totalCerrados = projects.filter((p) => p.projectStatus === 'Cerrado').length;

    return (
        <div className="app-wrapper">
            <Nav />
            <main className="container main-content">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="mb-0">Panel de Proyectos</h2>
                </div>

                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <div className="stat-box">
                            <div className="text-muted small">Pendientes</div>
                            <div className="fs-4 fw-bold text-warning">{totalPendientes}</div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="stat-box">
                            <div className="text-muted small">En curso</div>
                            <div className="fs-4 fw-bold text-primary">{totalEnCurso}</div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="stat-box">
                            <div className="text-muted small">Cerrados</div>
                            <div className="fs-4 fw-bold text-success">{totalCerrados}</div>
                        </div>
                    </div>
                </div>

                {feedback && (
                    <div className="alert alert-info py-2">{feedback}</div>
                )}

                <ProjectForm
                    teams={teams}
                    editingProject={editingProject}
                    onSave={handleSaveProject}
                    onCancel={() => setEditingProject(null)}
                />

                <div className="card p-3 mb-3">
                    <div className="row g-2 align-items-center">
                        <div className="col-md-8">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Buscar proyecto por nombre o descripcion..."
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                            />
                        </div>
                        <div className="col-md-4">
                            <select
                                className="form-select"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="">Todos los estados</option>
                                <option value="Pendiente">Pendiente</option>
                                <option value="En curso">En curso</option>
                                <option value="Cerrado">Cerrado</option>
                            </select>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="card p-4 text-center">Cargando proyectos...</div>
                ) : (
                    <ProjectList
                        projects={proyectosFiltrados}
                        onEdit={(proj) => setEditingProject(proj)}
                        onDelete={handleDeleteProject}
                    />
                )}
            </main>
            <Footer />
        </div>
    );
}

export { HomeView };
