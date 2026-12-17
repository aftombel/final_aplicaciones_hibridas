import { apiFetch } from './api';

export function loginUser(credentials) {
    return apiFetch('/users/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
    });
}

export function registerUser(data) {
    return apiFetch('/users/register', {
        method: 'POST',
        body: JSON.stringify(data)
    });
}

export function getUsers() {
    return apiFetch('/users');
}

export function getUserById(id) {
    return apiFetch(`/users/${id}`);
}

export function updateUser(id, data) {
    return apiFetch(`/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
}

export function deleteUser(id) {
    return apiFetch(`/users/${id}`, {
        method: 'DELETE'
    });
}
