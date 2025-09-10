import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    data: [],
    loading: false
}

export const faqSlice = createSlice({
    name: 'faq',
    initialState,
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setFaqs: (state, action) => {
            state.data = action.payload;
        }
    }
})

export const { setLoading, setFaqs } = faqSlice.actions;

export default faqSlice.reducer;