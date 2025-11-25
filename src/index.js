// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App';
import store from './store';

// 5 - Subscribe: called every time an action updates the state
store.subscribe(() => {
  console.log('Redux state changed:', store.getState());
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* Provider makes the Store available to the whole app */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
