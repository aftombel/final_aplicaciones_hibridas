import { apiFetch } from './api';

export function getTeams() {
    return apiFetch('/teams');
}

export function getTeamById(id) {
    return apiFetch(`/teams/${id}`);
}

export function createTeam(data) {
    return apiFetch('/teams', {
        method: 'POST',
        body: JSON.stringify(data)
    });
}

export function updateTeam(id, data) {
    return apiFetch(`/teams/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
}

export function deleteTeam(id) {
    return apiFetch(`/teams/${id}`, {
        method: 'DELETE'
    });
}
