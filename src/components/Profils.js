// src/components/Profile.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../reducers/authReducer';

const Profile = () => {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);

  if (!token) {
    return (
      <div style={styles.card}>
        <h2>Profile (Protected)</h2>
        <p>You are not logged in. Please log in to see your profile.</p>
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <h2>Profile (Protected by JWT)</h2>
      <p><strong>Username:</strong> {user?.username}</p>
      <p><strong>Role:</strong> {user?.role}</p>
      <p><strong>Issued At:</strong> {user?.issuedAt}</p>
      <p><strong>JWT Token:</strong></p>
      <code style={styles.code}>{token}</code>

      <button onClick={() => dispatch(logout())} style={{ marginTop: '1rem' }}>
        Logout
      </button>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ccc',
    padding: '1rem',
    borderRadius: '8px',
    maxWidth: '600px',
  },
  code: {
    display: 'block',
    wordBreak: 'break-all',
    background: '#f5f5f5',
    padding: '0.5rem',
    borderRadius: '4px',
  },
};

export default Profile;
