import { useState, useEffect } from 'react';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { TeamForm } from '../components/TeamForm';
import { TeamList } from '../components/TeamList';
import {
    getTeams,
    createTeam,
    updateTeam,
    deleteTeam
} from '../services/teamService';
import { getUsers } from '../services/userService';

function TeamsView() {
    const [teams, setTeams] = useState([]);
    const [users, setUsers] = useState([]);
    const [editingTeam, setEditingTeam] = useState(null);
    const [loading, setLoading] = useState(true);
    const [feedback, setFeedback] = useState('');

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const [teamsResp, usersResp] = await Promise.all([
                    getTeams(),
                    getUsers()
                ]);
                setTeams(teamsResp.data || []);
                setUsers(usersResp.data || []);
            } catch (err) {
                setFeedback(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    async function handleSaveTeam(teamData) {
        setFeedback('');
        if (editingTeam) {
            const resp = await updateTeam(editingTeam._id, teamData);
            setTeams(teams.map((t) => (t._id === editingTeam._id ? resp.data : t)));
            setEditingTeam(null);
            setFeedback('Equipo actualizado correctamente');
        } else {
            const resp = await createTeam(teamData);
            setTeams([resp.data, ...teams]);
            setFeedback('Equipo creado correctamente');
        }
    }

    async function handleDeleteTeam(teamId) {
        if (!window.confirm('¿Seguro que queres eliminar este equipo?')) {
            return;
        }
        try {
            await deleteTeam(teamId);
            setTeams(teams.filter((t) => t._id !== teamId));
            if (editingTeam && editingTeam._id === teamId) {
                setEditingTeam(null);
            }
            setFeedback('Equipo eliminado');
        } catch (err) {
            setFeedback(err.message);
        }
    }

    return (
        <div className="app-wrapper">
            <Nav />
            <main className="container main-content">
                <h2 className="mb-3">Equipos de Trabajo</h2>

                {feedback && (
                    <div className="alert alert-info py-2">{feedback}</div>
                )}

                <TeamForm
                    users={users}
                    editingTeam={editingTeam}
                    onSave={handleSaveTeam}
                    onCancel={() => setEditingTeam(null)}
                />

                {loading ? (
                    <div className="card p-4 text-center">Cargando equipos...</div>
                ) : (
                    <TeamList
                        teams={teams}
                        onEdit={(team) => setEditingTeam(team)}
                        onDelete={handleDeleteTeam}
                    />
                )}
            </main>
            <Footer />
        </div>
    );
}

export { TeamsView };
