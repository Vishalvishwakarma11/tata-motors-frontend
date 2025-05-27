import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ENDPOINT } from "../../utils/api/apiConfig";
import { axiosInstance } from "../../utils/axiosInstance";

export const fetchMapData = createAsyncThunk(
  "map/dealerlist",
  async (cityParam, { rejectWithValue }) => {
    try {
      const url = `${ENDPOINT.DEALER_MAP}/${cityParam}`;
      const { data } = await axiosInstance.get(url);
      return { data: data.data };
    } catch (error) {
      console.log("fetchMapData error:", error);
      const errorMessage =
        error.response?.data?.message || "Failed to fetch dealer list";
      return rejectWithValue(errorMessage);
    }
  }
);

export const cityList = createAsyncThunk(
  "map/citylist",
  async (param, { rejectWithValue }) => {
    try {
      const url = `${ENDPOINT.GET_DATA}/${param}`;
      const { data } = await axiosInstance.get(url);
      return { data: data.data };
    } catch (error) {
      console.log("cityList error:", error);
      const errorMessage =
        error.response?.data?.message || "Failed to fetch city list";
      return rejectWithValue(errorMessage);
    }
  }
);

const mapSlice = createSlice({
  name: "map",
  initialState: {
    loading: false,
    error: null,
    cityList: [],
    dealerList: [],
  },
  reducers: {
    resetList: (state) => {
      state.error = null;
      state.dealerList = [];
      state.cityList = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMapData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMapData.fulfilled, (state, action) => {
        state.loading = false;
        const { data } = action.payload;
        state.dealerList = data;
      })
      .addCase(fetchMapData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(cityList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(cityList.fulfilled, (state, action) => {
        state.loading = false;
        const { data } = action.payload;
        state.cityList = data;
      })
      .addCase(cityList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetList } = mapSlice.actions;
export default mapSlice.reducer;
