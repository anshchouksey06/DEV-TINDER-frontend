
import { createSlice } from "@reduxjs/toolkit";

const AllConnections = createSlice({
  name: "connections",

  initialState: [],

  reducers: {

    // Replace the complete connections array
    setConnections: (state, action) => {
      return action.payload;
    },

    // Add one new connection to the existing array
    addConnection: (state, action) => {
      state.push(action.payload);
    },

    // Remove a connection using its ID
    removeConnection: (state, action) => {
      return state.filter((user) => user._id !== action.payload);
    }

  }
});

export const {
  setConnections,
  addConnection,
  removeConnection
} = AllConnections.actions;

export default AllConnections.reducer;
