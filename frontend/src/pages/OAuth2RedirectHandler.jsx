import React, { useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const OAuth2RedirectHandler = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { loginWithToken } = useContext(AuthContext);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const token = params.get('token');

        if (token) {
            loginWithToken(token);
        } else {
            navigate('/login', { state: { error: 'OAuth2 authentication failed' } });
        }
    }, [location, loginWithToken, navigate]);

    return <div>Handling redirect...</div>;
};

export default OAuth2RedirectHandler;
