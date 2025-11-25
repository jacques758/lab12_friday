# React Redux + JWT Demo

This project is a small self-directed exercise to practice **React**, **Redux**, and **JWT (JSON Web Token)** concepts.

It was created using `create-react-app`.

---

## Technologies

- React
- Redux
- React-Redux

---

## Concepts Demonstrated

### Redux

0. **State**
   - The global Redux state contains an `auth` slice:
     - `token`: fake JWT string
     - `user`: decoded user information (username, role, issuedAt)
     - `loading`: indicates login is in progress
     - `error`: holds login error messages

1. **Store**
   - `store.js` creates a Redux `store` using `createStore` and a root reducer.
   - The store holds the entire state tree and is passed to the app via `Provider`.

2. **Reducer**
   - `authReducer.js` is a pure function `(state, action) => newState`.
   - It handles actions like `LOGIN_REQUEST`, `LOGIN_SUCCESS`, `LOGIN_FAILURE`, and `LOGOUT`.

3. **Action**
   - Action objects describe what happened, for example:
     - `{ type: 'auth/LOGIN_REQUEST' }`
     - `{ type: 'auth/LOGIN_SUCCESS', payload: { token, user } }`
   - There are helper action creators in `authReducer.js`.

4. **Dispatch**
   - Components dispatch actions to the store.
   - In `LoginForm`, when the user submits the form:
     - `dispatch(loginRequest())`
     - After calling the fake API:
       - `dispatch(loginSuccess(token, user))` or `dispatch(loginFailure(error))`

5. **Subscribe**
   - In `index.js`, `store.subscribe` is used to log the new state to the console each time an action is dispatched.

### JWT (JSON Web Token)

- A fake JWT is generated in `fakeApi.js`:
  - Structure: `header.payload.signature`
  - `header` and `payload` are encoded using Base64.
- When the user logs in with:
  - Username: `admin`
  - Password: `password`
- The fake API returns a token that is:
  - Saved in Redux state
  - Decoded to extract user data (username, role, issuedAt)
- The `Profile` component:
  - Reads the token and decoded user from Redux
  - Acts like a protected route: it only shows user information if the token exists.

---




however io could test properly the login functionality and the website because  of some module not found error. in app and store js files