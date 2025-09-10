import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  loading: false,
};

export const termsSlice = createSlice({
  name: "terms",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setTerms: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { setLoading, setTerms } = termsSlice.actions;

export default termsSlice.reducer;
