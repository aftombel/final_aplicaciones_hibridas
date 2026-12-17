import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

function leerUsuarioLocal() {
    try {
        const guardado = localStorage.getItem('user');
        return guardado ? JSON.parse(guardado) : null;
    } catch {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [token, setToken] = useState(() => localStorage.getItem('token') || '');
    const [user, setUser] = useState(leerUsuarioLocal);

    // Si api.js detecta el token vencido cierro la sesion y PrivateRoute manda al login
    useEffect(() => {
        function handleExpirada() {
            setToken('');
            setUser(null);
        }
        window.addEventListener('sesion-expirada', handleExpirada);
        return () => window.removeEventListener('sesion-expirada', handleExpirada);
    }, []);

    // Guardo el token y los datos del usuario al iniciar sesion
    function loginSession(nuevoToken, datosUsuario) {
        localStorage.setItem('token', nuevoToken);
        localStorage.setItem('user', JSON.stringify(datosUsuario));
        setToken(nuevoToken);
        setUser(datosUsuario);
    }

    // Limpio el estado y el localStorage al cerrar sesion
    function logoutSession() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken('');
        setUser(null);
    }

    // Actualizo los datos del usuario en sesion cuando edita su perfil
    function updateUserSession(datosActualizados) {
        localStorage.setItem('user', JSON.stringify(datosActualizados));
        setUser(datosActualizados);
    }

    const value = {
        token,
        user,
        isAuthenticated: Boolean(token),
        loginSession,
        logoutSession,
        updateUserSession
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
