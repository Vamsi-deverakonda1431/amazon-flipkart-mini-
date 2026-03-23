import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    const isAdmin = user?.roles?.includes('ROLE_ADMIN');

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">E-Commerce</Link>
            </div>
            <div className="navbar-menu">
                {user ? (
                    <>
                        <Link to="/">Dashboard</Link>
                        {isAdmin && <Link to="/admin">Admin Panel</Link>}
                        <Link to="/profile">Profile</Link>
                        <button className="btn-logout" onClick={logout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
