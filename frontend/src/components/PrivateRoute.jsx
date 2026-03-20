import React from 'react';
import { Navigate } from 'react-router-dom';

// Protege rotas que requerem autenticação
// requiredRole: se definido, só utilizadores com esse role podem aceder
function PrivateRoute({ children, requiredRole }) {
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    if (!user || !user.token) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && user.role !== requiredRole) {
        return <Navigate to="/home" replace />;
    }

    return children;
}

// Redireciona utilizadores já autenticados para /home (ex: /login, /register)
export function GuestRoute({ children }) {
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    if (user && user.token) {
        return <Navigate to="/home" replace />;
    }

    return children;
}

export default PrivateRoute;
