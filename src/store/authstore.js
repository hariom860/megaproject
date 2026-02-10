import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: false,        // false = not logged in, true = logged in
  userData: null,       // store user information
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    Login: (state, action) => {
      state.status = true;
      state.userData = action.payload; // directly store payload
    },
    Logout: (state) => {
      state.status = false;
      state.userData = null;
    }
  }
});

// Export actions
export const { Login, Logout } = authSlice.actions;

// Export reducer
export default authSlice.reducer;