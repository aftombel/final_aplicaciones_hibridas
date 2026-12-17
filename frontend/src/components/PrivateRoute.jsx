import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Si el usuario no tiene token lo redirijo al login
function PrivateRoute({ children }) {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export { PrivateRoute };
