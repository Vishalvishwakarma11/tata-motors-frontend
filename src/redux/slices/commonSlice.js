import { createSlice } from "@reduxjs/toolkit";

const commonSlice = createSlice({
  name: "common",
  initialState: {
    loading: false,
    selectedCarId: [],
  },
  reducers: {
    isLoading: (state, action) => {
      state.loading = action.payload;
    },
    setSelectedCarId: (state, action) => {
      state.selectedCarId = action.payload;
    },
  },
});

export const { isLoading, setSelectedCarId } = commonSlice.actions;
export default commonSlice.reducer;
