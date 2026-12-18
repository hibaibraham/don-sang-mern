import { createSlice } from '@reduxjs/toolkit';

// Second slice pour l'état de l'interface (notification toast)
const initialState = {
    message: '',
    visible: false,
    id: 0 // change à chaque notification pour relancer le minuteur de 3 s
};

export const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        showToast: (state, action) => {
            state.message = action.payload;
            state.visible = true;
            state.id += 1;
        },

        hideToast: (state) => {
            state.visible = false;
        }
    }
});

export const { showToast, hideToast } = uiSlice.actions;

export default uiSlice.reducer;
