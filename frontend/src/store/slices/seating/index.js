import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  loading: false,
};

export const seatingSlice = createSlice({
  name: "seating",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setSeating: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { setLoading, setSeating } = seatingSlice.actions;

export default seatingSlice.reducer;
