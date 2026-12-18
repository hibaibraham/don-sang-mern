import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import { ThemeContext } from '../context/ThemeContext';

export default function Navbar() {
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { theme, toggleTheme } = useContext(ThemeContext);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                <NavLink to="/" className="navbar-brand">
                    DonSang
                </NavLink>

                <div className="navbar-links">
                    <NavLink to="/campagnes" end className="nav-link">
                        Campagnes
                    </NavLink>

                    {user && (
                        <>
                            <NavLink to="/mes-campagnes" className="nav-link">
                                Mes campagnes
                            </NavLink>
                            <NavLink to="/ma-carte" className="nav-link">
                                Ma carte
                            </NavLink>
                        </>
                    )}

                    {user?.role === 'admin' && (
                        <NavLink to="/admin/membres" className="nav-link">
                            Membres
                        </NavLink>
                    )}

                    <button onClick={toggleTheme} className="nav-button">
                        {theme === 'light' ? 'Sombre' : 'Clair'}
                    </button>

                    {user ? (
                        <button onClick={handleLogout} className="nav-button">
                            Déconnexion ({user.name})
                        </button>
                    ) : (
                        <>
                            <NavLink to="/login" className="nav-link">
                                Connexion
                            </NavLink>
                            <NavLink to="/register" className="nav-link">
                                Inscription
                            </NavLink>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
