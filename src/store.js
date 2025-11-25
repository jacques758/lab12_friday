// src/store.js
import { createStore, combineReducers } from 'redux';
import authReducer from './reducers/authReducer';

// 0 - Global State is built from all reducers
const rootReducer = combineReducers({
  auth: authReducer,
});

// Optional initial state
const initialState = {};

// 1 - Store: holds the state tree
const store = createStore(
  rootReducer,
  initialState,
  // Enable Redux DevTools if the extension is installed
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;
