const API_URL = 'http://localhost:3000/api';

// Funcion central para hacer peticiones a la API enviando el token JWT
async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem('token');

    const headers = {
        'Content-Type': 'application/json; charset=UTF-8',
        ...(options.headers || {})
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const config = {
        ...options,
        headers
    };

    const response = await fetch(`${API_URL}${endpoint}`, config);
    const json = await response.json().catch(() => ({}));

    if (!response.ok) {
        // Si el token expiro o es invalido limpio la sesion local
        // (un 403 por falta de permisos no cierra la sesion)
        const tokenVencido = response.status === 401 || json.msg === 'Token invalido o expirado';
        if (tokenVencido && endpoint !== '/users/login') {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Aviso al AuthContext que la sesion vencio
            window.dispatchEvent(new Event('sesion-expirada'));
        }
        throw new Error(json.msg || 'Error en la comunicacion con el servidor');
    }

    return json;
}

export { apiFetch, API_URL };
