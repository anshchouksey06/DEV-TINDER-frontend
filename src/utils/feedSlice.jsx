import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
  name: "feed",
  initialState: null,
  reducers: {
    addfeed: (state, action) => {
      return action.payload;
    },
    // removes one user from the feed by id
    removeUserFromFeed: (state, action) => {
      return state.filter((user) => user._id !== action.payload);
    },
    removeFeed: () => {
      return null;
    },
  },
});

export const { addfeed, removeUserFromFeed, removeFeed } = feedSlice.actions;
export default feedSlice.reducer;