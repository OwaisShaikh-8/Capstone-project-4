import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    otherusers: null,
    profile: null,
  },
  reducers: {
    getUser: (state, action) => {
      state.user = action.payload;
    },
    getOtherUsers: (state, action) => {
      state.otherusers = action.payload;
    },
    getMyProfile: (state, action) => {
      state.profile = action.payload;
    },
    followingUpdate: (state, action) => {
      if (state.user.following.includes(action.payload)) {
        state.user.following = state.user.following.filter((itemid) => {
          return itemid !== action.payload;
        });
      } else {
        state.user.following.push(action.payload);
      }
    },
  }, // ✅ ← this bracket was missing
});

export const { getUser, getOtherUsers, getMyProfile, followingUpdate } =
  userSlice.actions;

export default userSlice.reducer;
