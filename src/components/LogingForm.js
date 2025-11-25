// src/components/LoginForm.js
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loginRequest,
  loginSuccess,
  loginFailure,
} from '../reducers/authReducer';
import { fakeLogin, decodeFakeJwt } from '../utils/fakeApi';

const LoginForm = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 4 - Dispatch: send an action to the store
    dispatch(loginRequest());

    try {
      const response = await fakeLogin(username, password);
      const user = decodeFakeJwt(response.token);

      dispatch(loginSuccess(response.token, user));
    } catch (err) {
      dispatch(loginFailure(err.message));
    }
  };

  return (
    <div style={styles.card}>
      <h2>Login (JWT Demo)</h2>
      <p>Try: <strong>admin / password</strong></p>
      <form onSubmit={handleSubmit}>
        <div style={styles.field}>
          <label>Username:</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
          />
        </div>
        <div style={styles.field}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            disabled={loading}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      {error && <p style={styles.error}>{error}</p>}
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ccc',
    padding: '1rem',
    borderRadius: '8px',
    maxWidth: '320px',
    marginBottom: '1rem',
  },
  field: {
    marginBottom: '0.75rem',
    display: 'flex',
    flexDirection: 'column',
  },
  error: {
    color: 'red',
    marginTop: '0.5rem',
  },
};

export default LoginForm;
