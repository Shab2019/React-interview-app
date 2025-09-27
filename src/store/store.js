// src/store/store.js

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import candidatesReducer from './candidatesSlice';

// Configuration for redux-persist
const persistConfig = {
  key: 'root',            // the key for localStorage
  storage,                // use localStorage
  whitelist: ['candidates'] // only persist the 'candidates' slice
};

// Combine all reducers here
const rootReducer = combineReducers({
  candidates: candidatesReducer
});

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure the Redux store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }) // disable serializable check for redux-persist
});

// Create persistor
export const persistor = persistStore(store);

export default store;
