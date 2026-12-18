import React, { useContext } from 'react';
import { Outlet } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NotificationToast from '../components/NotificationToast';
import { ThemeContext } from '../context/ThemeContext';

export default function RootLayout() {
    const { theme } = useContext(ThemeContext);

    // La classe "light" ou "dark" choisit les couleurs définies dans index.css
    return (
        <div className={`app ${theme}`}>
            {/* Écrit une seule fois ici pour toutes les routes enfants */}
            <Navbar />

            <main className="container main">
                {/* React Router injecte ici la page correspondant à l'URL */}
                <Outlet />
            </main>

            <Footer />
            <NotificationToast />
        </div>
    );
}
