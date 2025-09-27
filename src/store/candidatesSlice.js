// src/store/candidatesSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: []
};

export const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidate: (state, action) => {
      state.list.push(action.payload);
    },
    removeCandidate: (state, action) => {
      state.list = state.list.filter(candidate => candidate.id !== action.payload);
    },
    clearCandidates: (state) => {
      state.list = [];
    }
  }
});

export const { addCandidate, removeCandidate, clearCandidates } = candidatesSlice.actions;
export default candidatesSlice.reducer;
