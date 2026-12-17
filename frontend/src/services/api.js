import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const generateImage = async (prompt) => {
  try {
    const response = await api.post('/generate', { prompt });
    return response.data; // Standard axios response.data contains { image: "..." }
  } catch (error) {
    console.error('API Error:', error);
    const message = error.response?.data?.error || error.message || 'Failed to generate image';
    throw new Error(message);
  }
};