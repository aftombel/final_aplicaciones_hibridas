import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { getProjectById } from '../services/projectService';
import {
    getTasksByProject,
    createTask,
    updateTask,
    deleteTask
} from '../services/taskService';

function ProjectTasksView() {
    const { id } = useParams();

    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');
    const [feedback, setFeedback] = useState('');

    // Paso [id] en las dependencias para que cargue solo al abrir o cambiar de proyecto
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            setErrorMsg('');
            try {
                const [projResp, tasksResp] = await Promise.all([
                    getProjectById(id),
                    getTasksByProject(id)
                ]);
                setProject(projResp.data);
                setTasks(tasksResp.data || []);
            } catch (err) {
                setErrorMsg(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [id]);

    async function handleSaveTask(taskData) {
        setFeedback('');
        if (editingTask) {
            const resp = await updateTask(editingTask._id, taskData);
            setTasks(tasks.map((t) => (t._id === editingTask._id ? resp.data : t)));
            setEditingTask(null);
            setFeedback('Tarea actualizada');
        } else {
            const resp = await createTask({ ...taskData, projectId: id });
            setTasks([resp.data, ...tasks]);
            setFeedback('Tarea agregada al proyecto');
        }
    }

    async function handleStatusChange(taskId, newStatus) {
        try {
            const resp = await updateTask(taskId, { taskStatus: newStatus });
            setTasks(tasks.map((t) => (t._id === taskId ? resp.data : t)));
        } catch (err) {
            setFeedback(err.message);
        }
    }

    async function handleDeleteTask(taskId) {
        if (!window.confirm('¿Seguro que queres eliminar esta tarea?')) {
            return;
        }
        try {
            await deleteTask(taskId);
            setTasks(tasks.filter((t) => t._id !== taskId));
            if (editingTask && editingTask._id === taskId) {
                setEditingTask(null);
            }
            setFeedback('Tarea eliminada');
        } catch (err) {
            setFeedback(err.message);
        }
    }

    return (
        <div className="app-wrapper">
            <Nav />
            <main className="container main-content">
                <div className="mb-3">
                    <Link to="/" className="btn btn-sm btn-outline-secondary">
                        ← Volver a Proyectos
                    </Link>
                </div>

                {loading ? (
                    <div className="card p-4 text-center">Cargando tareas del proyecto...</div>
                ) : errorMsg ? (
                    <div className="alert alert-danger">{errorMsg}</div>
                ) : (
                    <>
                        {project && (
                            <div className="card p-4 mb-4">
                                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
                                    <div>
                                        <h2 className="mb-1">{project.name}</h2>
                                        <p className="text-muted mb-2">{project.description}</p>
                                        <div className="small text-muted">
                                            Equipo:{' '}
                                            <strong>
                                                {project.teamId ? project.teamId.teamName : 'Sin equipo asignado'}
                                            </strong>
                                        </div>
                                    </div>
                                    <span className="badge bg-dark fs-6">{project.projectStatus}</span>
                                </div>
                            </div>
                        )}

                        {feedback && (
                            <div className="alert alert-info py-2">{feedback}</div>
                        )}

                        <TaskForm
                            editingTask={editingTask}
                            onSave={handleSaveTask}
                            onCancel={() => setEditingTask(null)}
                        />

                        <h4 className="mb-3">Tareas del proyecto ({tasks.length})</h4>
                        <TaskList
                            tasks={tasks}
                            onStatusChange={handleStatusChange}
                            onEdit={(task) => setEditingTask(task)}
                            onDelete={handleDeleteTask}
                        />
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
}

export { ProjectTasksView };
