import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import './Profile.css';

const Profile = () => {
    const { user, loginWithToken } = useContext(AuthContext); // Use context to update if needed
    const [profile, setProfile] = useState({ username: '', email: '' });
    const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '' });
    const [profileMessage, setProfileMessage] = useState('');
    const [passwordMessage, setPasswordMessage] = useState('');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await api.get('/users/profile');
            setProfile(response.data);
        } catch (error) {
            console.error('Failed to load profile', error);
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put('/users/profile', profile);
            setProfileMessage('Profile updated successfully!');
            setTimeout(() => setProfileMessage(''), 3000);
        } catch (error) {
            setProfileMessage(error.response?.data?.message || 'Failed to update profile.');
        }
    };

    const handlePasswordUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put('/users/change-password', passwords);
            setPasswordMessage('Password updated successfully!');
            setPasswords({ oldPassword: '', newPassword: '' });
            setTimeout(() => setPasswordMessage(''), 3000);
        } catch (error) {
            setPasswordMessage(error.response?.data?.message || 'Failed to update password.');
        }
    };

    return (
        <div className="profile-container">
            <h1>My Profile</h1>

            <div className="profile-grid">
                <div className="profile-card">
                    <h2>Update Information</h2>
                    {profileMessage && <div className="message info">{profileMessage}</div>}
                    <form onSubmit={handleProfileUpdate}>
                        <div className="form-group">
                            <label>Username</label>
                            <input
                                type="text"
                                value={profile.username}
                                onChange={e => setProfile({ ...profile, username: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                value={profile.email}
                                onChange={e => setProfile({ ...profile, email: e.target.value })}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary">Update Profile</button>
                    </form>
                </div>

                <div className="profile-card">
                    <h2>Change Password</h2>
                    {passwordMessage && <div className="message info">{passwordMessage}</div>}
                    <form onSubmit={handlePasswordUpdate}>
                        <div className="form-group">
                            <label>Current Password</label>
                            <input
                                type="password"
                                value={passwords.oldPassword}
                                onChange={e => setPasswords({ ...passwords, oldPassword: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>New Password</label>
                            <input
                                type="password"
                                value={passwords.newPassword}
                                onChange={e => setPasswords({ ...passwords, newPassword: e.target.value })}
                                required
                                minLength={6}
                            />
                        </div>
                        <button type="submit" className="btn-primary">Change Password</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
