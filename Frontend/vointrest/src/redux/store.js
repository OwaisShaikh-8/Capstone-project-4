import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage"; // defaults to localStorage
import { persistReducer, persistStore } from "redux-persist";

import userSlice from "./userSlice.js";
import postSlice from "./postSlice.js";

// Combine all reducers
const rootReducer = combineReducers({
  user: userSlice,
  post: postSlice,
});

// Redux Persist configuration
const persistConfig = {
  key: "root",
  version: 1,
  storage, // use localStorage
  // whitelist: ["user"], // optional: persist only the "user" slice
  // blacklist: ["post"], // optional: exclude some slices
};

// Wrap rootReducer with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Create store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // avoids warnings from redux-persist
    }),
});

// Create persistor
export const persistor = persistStore(store);
