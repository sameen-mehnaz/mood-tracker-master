import axios from 'axios';

const API_URL = '/api/moods/';

// Create new mood
const createMood = async (moodData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(API_URL, moodData, config);
  return response.data;
};

// Get all moods for a user
const getMoods = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(API_URL, config);
  return response.data;
};

// Get moods by specific date
const getMoodsByDate = async (date, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(`${API_URL}?date=${date}`, config);
  return response.data;
};

// Get moods in a date range (used for weekly or monthly filters)
const getMoodsByRange = async (startDate, endDate, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(`${API_URL}?startDate=${startDate}&endDate=${endDate}`, config);
  return response.data;
};

// Delete a mood
const deleteMood = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.delete(`${API_URL}${id}`, config);
  return response.data;
};

const moodService = {
  createMood,
  getMoods,
  getMoodsByDate,
  getMoodsByRange,
  deleteMood,
};

export default moodService;
