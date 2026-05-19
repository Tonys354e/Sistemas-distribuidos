const API_URL = 'http://localhost:3000';

export const getUsers = async () => {
  const response = await fetch(`${API_URL}/`);  // ← ruta correcta es /
  return await response.json();
};