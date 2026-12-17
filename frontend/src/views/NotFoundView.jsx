import { Link } from 'react-router-dom';

function NotFoundView() {
    return (
        <div className="container mt-5 text-center">
            <div className="card p-5 mx-auto" style={{ maxWidth: '500px' }}>
                <h2 className="text-danger mb-3">404 - Recurso no encontrado</h2>
                <p className="text-muted">La pagina que estas buscando no existe.</p>
                <Link to="/" className="btn btn-primary mt-2">
                    Volver al inicio
                </Link>
            </div>
        </div>
    );
}

export { NotFoundView };
