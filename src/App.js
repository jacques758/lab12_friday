// src/App.js
import React from 'react';
import LoginForm from './components/LoginForm';
import Profile from './components/Profile';

function App() {
  return (
    <div style={styles.app}>
      <h1>Redux + JWT Demo</h1>
      <p>
        This small app demonstrates <strong>React Redux</strong> (State, Store, Reducer,
        Actions, Dispatch, Subscribe) and a <strong>fake JWT</strong> login.
      </p>

      <LoginForm />
      <Profile />
    </div>
  );
}

const styles = {
  app: {
    fontFamily: 'sans-serif',
    padding: '1.5rem',
  },
};

export default App;
