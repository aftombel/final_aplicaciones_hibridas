import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import { AuthProvider } from './context/AuthContext';
import { PrivateRoute } from './components/PrivateRoute';
import { HomeView } from './views/HomeView';
import { LoginView } from './views/LoginView';
import { RegisterView } from './views/RegisterView';
import { TeamsView } from './views/TeamsView';
import { ProjectTasksView } from './views/ProjectTasksView';
import { AccountView } from './views/AccountView';
import { NotFoundView } from './views/NotFoundView';

// Definicion de las rutas de la aplicacion
const router = createBrowserRouter([
    {
        path: '/',
        element: (
            <PrivateRoute>
                <HomeView />
            </PrivateRoute>
        ),
        errorElement: <NotFoundView />
    },
    {
        path: '/login',
        element: <LoginView />
    },
    {
        path: '/register',
        element: <RegisterView />
    },
    {
        path: '/teams',
        element: (
            <PrivateRoute>
                <TeamsView />
            </PrivateRoute>
        )
    },
    {
        path: '/project-tasks/:id',
        element: (
            <PrivateRoute>
                <ProjectTasksView />
            </PrivateRoute>
        )
    },
    {
        path: '/account',
        element: (
            <PrivateRoute>
                <AccountView />
            </PrivateRoute>
        )
    },
    {
        path: '*',
        element: <NotFoundView />
    }
]);

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </React.StrictMode>
);
