import React from 'react';
import { Routes, Route } from 'react-router-dom';

import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Accueil from './pages/Accueil';
import Login from './pages/Login';
import Register from './pages/Register';
import CampagneList from './pages/CampagneList';
import CampagneDetail from './pages/CampagneDetail';
import CampagneForm from './pages/CampagneForm';
import MesCampagnes from './pages/MesCampagnes';
import MaCarte from './pages/MaCarte';
import AdminMembres from './pages/AdminMembres';
import NotFound from './pages/NotFound';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<RootLayout />}>
                <Route index element={<Accueil />} />

                {/* Pages publiques */}
                <Route path="campagnes" element={<CampagneList />} />
                <Route path="campagnes/:id" element={<CampagneDetail />} />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />

                {/* Pages protégées : membre connecté */}
                <Route
                    path="mes-campagnes"
                    element={
                        <ProtectedRoute>
                            <MesCampagnes />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="ma-carte"
                    element={
                        <ProtectedRoute>
                            <MaCarte />
                        </ProtectedRoute>
                    }
                />

                {/* Pages protégées : admin uniquement */}
                <Route
                    path="campagnes/nouvelle"
                    element={
                        <ProtectedRoute adminOnly>
                            <CampagneForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="campagnes/:id/modifier"
                    element={
                        <ProtectedRoute adminOnly>
                            <CampagneForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="admin/membres"
                    element={
                        <ProtectedRoute adminOnly>
                            <AdminMembres />
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}
