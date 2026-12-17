import { apiFetch } from './api';

export function getTasksByProject(projectId) {
    return apiFetch(`/projects/${projectId}/tasks`);
}

export function createTask(data) {
    return apiFetch('/tasks', {
        method: 'POST',
        body: JSON.stringify(data)
    });
}

export function updateTask(id, data) {
    return apiFetch(`/tasks/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
}

export function deleteTask(id) {
    return apiFetch(`/tasks/${id}`, {
        method: 'DELETE'
    });
}
