import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    data: [],
    loading: false
}

export const feedbackSlice = createSlice({
    name: 'feedback',
    initialState,
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setFeedbacks: (state, action) => {
            state.data = action.payload;
        }
    }
})

export const { setLoading, setFeedbacks } = feedbackSlice.actions;

export default feedbackSlice.reducer;