// src/utils/fakeApi.js

// Generate a fake JWT string: header.payload.signature (base64)
function createFakeJwt(payloadObj) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const encode = (obj) => window.btoa(JSON.stringify(obj));
  return `${encode(header)}.${encode(payloadObj)}.signature`;
}

// Decode the "JWT" payload (for demo only, no real security)
export function decodeFakeJwt(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payloadJson = window.atob(parts[1]);
    return JSON.parse(payloadJson);
  } catch (e) {
    return null;
  }
}

// Simulated login API with a delay
export function fakeLogin(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // very simple check for the demo
      if (username === 'admin' && password === 'password') {
        const payload = {
          username,
          role: 'admin',
          issuedAt: new Date().toISOString(),
        };
        const token = createFakeJwt(payload);
        resolve({ token });
      } else {
        reject(new Error('Invalid username or password'));
      }
    }, 800);
  });
}
