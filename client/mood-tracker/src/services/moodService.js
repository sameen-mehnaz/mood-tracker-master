import axios from 'axios';

const API_URL = 'http://localhost:5000/api/moods/';

// Get all moods with token authorization
const getMoods = (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  return axios.get(API_URL, config).then((response) => response.data);
};

// Create mood with token
const createMood = (moodData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  return axios.post(API_URL, moodData, config).then((response) => response.data);
};

// Delete mood with token
const deleteMood = (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  return axios.delete(`${API_URL}${id}`, config);
};

export default {
  getMoods,
  createMood,
  deleteMood,
};
