// src/reducers/authReducer.js

// 0 - Slice of State managed by this reducer
const initialState = {
  token: null,        // JWT token (fake for this demo)
  user: null,         // decoded user info
  loading: false,
  error: null,
};

// 3 - Action type constants
const LOGIN_REQUEST = 'auth/LOGIN_REQUEST';
const LOGIN_SUCCESS = 'auth/LOGIN_SUCCESS';
const LOGIN_FAILURE = 'auth/LOGIN_FAILURE';
const LOGOUT = 'auth/LOGOUT';

// 2 - Reducer: pure function (state, action) => newState
export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        token: action.payload.token,
        user: action.payload.user,
        error: null,
      };
    case LOGIN_FAILURE:
      return {
        ...state,
        loading: false,
        token: null,
        user: null,
        error: action.payload,
      };
    case LOGOUT:
      return {
        ...state,
        token: null,
        user: null,
        error: null,
      };
    default:
      return state;
  }
}

// 3 - Action creators (helpers to create action objects)
export const loginRequest = () => ({
  type: LOGIN_REQUEST,
});

export const loginSuccess = (token, user) => ({
  type: LOGIN_SUCCESS,
  payload: { token, user },
});

export const loginFailure = (error) => ({
  type: LOGIN_FAILURE,
  payload: error,
});

export const logout = () => ({
  type: LOGOUT,
});
