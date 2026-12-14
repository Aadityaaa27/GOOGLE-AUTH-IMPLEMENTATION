const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000/api/auth'
).replace(/\/+$/, '');

async function post(path, body) {
  const response = await fetch(`${API_URL}/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const responseText = await response.text();
  let data;

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error('The backend returned an invalid response');
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}

export const registerApi = (formData) => post('register', formData);
export const loginApi = (formData) => post('login', formData);
export const googleLoginApi = (credential) => post('google', { token: credential });