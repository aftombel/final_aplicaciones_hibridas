import { apiFetch } from './api';

export function getProjects(statusFilter = '') {
    const query = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';
    return apiFetch(`/projects${query}`);
}

export function getProjectById(id) {
    return apiFetch(`/projects/${id}`);
}

export function createProject(data) {
    return apiFetch('/projects', {
        method: 'POST',
        body: JSON.stringify(data)
    });
}

export function updateProject(id, data) {
    return apiFetch(`/projects/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
}

export function deleteProject(id) {
    return apiFetch(`/projects/${id}`, {
        method: 'DELETE'
    });
}
