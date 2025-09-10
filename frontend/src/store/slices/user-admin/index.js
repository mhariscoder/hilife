import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  loading: false,
};

export const userAdmin = createSlice({
  name: "user-admin",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setUserAdmin: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { setLoading, setUserAdmin } = userAdmin.actions;

export default userAdmin.reducer;
