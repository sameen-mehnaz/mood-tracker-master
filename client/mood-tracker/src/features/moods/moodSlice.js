import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import moodService from './moodService';

const initialState = {
  moods: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

// Create new mood
export const createMood = createAsyncThunk(
  'moods/create',
  async (moodData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user?.token;
      console.log('createMood - Token being sent:', token);
      if (!token) {
        return thunkAPI.rejectWithValue('No token found');
      }
      return await moodService.createMood(moodData, token);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get all user moods
export const getMoods = createAsyncThunk(
  'moods/getAll',
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user?.token;
      console.log('getMoods - Token being sent:', token);
      if (!token) {
        return thunkAPI.rejectWithValue('No token found');
      }
      return await moodService.getMoods(token);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get moods by date
export const getMoodsByDate = createAsyncThunk(
  'moods/getByDate',
  async (date, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user?.token;
      console.log('getMoodsByDate - Token being sent:', token);
      if (!token) {
        return thunkAPI.rejectWithValue('No token found');
      }
      return await moodService.getMoodsByDate(date, token);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get moods by week
export const getMoodsByWeek = createAsyncThunk(
  'moods/getByWeek',
  async ({ startDate, endDate }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user?.token;
      console.log('getMoodsByWeek - Token being sent:', token);
      if (!token) {
        return thunkAPI.rejectWithValue('No token found');
      }
      return await moodService.getMoodsByRange(startDate, endDate, token);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get moods by month
export const getMoodsByMonth = createAsyncThunk(
  'moods/getByMonth',
  async ({ startDate, endDate }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user?.token;
      console.log('getMoodsByMonth - Token being sent:', token);
      if (!token) {
        return thunkAPI.rejectWithValue('No token found');
      }
      return await moodService.getMoodsByRange(startDate, endDate, token);
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete a mood
export const deleteMood = createAsyncThunk(
  'moods/delete',
  async (id, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user?.token;
      console.log('deleteMood - Token being sent:', token);
      if (!token) {
        return thunkAPI.rejectWithValue('No token found');
      }
      await moodService.deleteMood(id, token);
      return id;
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const moodSlice = createSlice({
  name: 'mood',
  initialState,
  reducers: {
    reset: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(createMood.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createMood.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.moods.push(action.payload);
      })
      .addCase(createMood.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // similarly for other thunks...
      .addCase(getMoods.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getMoods.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.moods = action.payload;
      })
      .addCase(getMoods.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // ... other cases remain unchanged
      .addCase(deleteMood.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteMood.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.moods = state.moods.filter((mood) => mood._id !== action.payload);
      })
      .addCase(deleteMood.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = moodSlice.actions;
export default moodSlice.reducer;
