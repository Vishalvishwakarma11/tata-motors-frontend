import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ENDPOINT } from "../../utils/api/apiConfig";
import { axiosInstance } from "../../utils/axiosInstance";

export const fetchList = createAsyncThunk(
  "getData/list",
  async ({ params }, { rejectWithValue }) => {
    const { param, type } = params;
    try {
      const url = `${ENDPOINT.GET_DATA}/${param}`;
      const { data } = await axiosInstance.get(url);
      return { data: data.data, type };
    } catch (error) {
      console.log("error", error);
      const errorMessage =
        error.response?.data?.message || "Failed to fetch car model details";
      return rejectWithValue(errorMessage);
    }
  }
);

const listSlice = createSlice({
  name: "list",
  initialState: {
    loading: false,
    error: null,
    stateList: [],
    cityList: [],
    dealerList: [],
  },
  reducers: {
    resetList: (state) => {
      state.error = null;
      state.dealerList = [];
      state.cityList = [];
      state.stateList = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchList.fulfilled, (state, action) => {
        state.loading = false;
        const { data, type } = action.payload;
        if (type == "state") {
          state.stateList = data;
          state.cityList = [];
          state.dealerList = [];
        } else if (type == "city") {
          state.cityList = data;
          state.dealerList = [];
        } else {
          state.dealerList = data;
        }
      })
      .addCase(fetchList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetList } = listSlice.actions;
export default listSlice.reducer;
