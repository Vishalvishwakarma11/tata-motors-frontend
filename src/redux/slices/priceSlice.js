import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axiosInstance";
import { ENDPOINT } from "../../utils/api/apiConfig";

export const fetchPrices = createAsyncThunk(
  "price/fetchPrices",
  async (
    {
      modelName,
      fuelTypes,
      transmissionTypes,
      editions,
      minPrice = 100000,
      maxPrice = 1000000,
    },
    { rejectWithValue }
  ) => {
    try {
      const queryParams = new URLSearchParams();

      if (modelName) queryParams.append("modelName", modelName);
      if (fuelTypes) queryParams.append("fuelType", fuelTypes);
      if (transmissionTypes)
        queryParams.append("transmissionType", transmissionTypes);
      if (editions) queryParams.append("edition", editions);
      queryParams.append("minPrice", minPrice);
      queryParams.append("maxPrice", maxPrice);
      const response = await axiosInstance.get(
        `${ENDPOINT.PRICE_DETAILS}?${queryParams.toString()}`
      );
      return response.data.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch Price";
      return rejectWithValue(errorMessage);
    }
  }
);

export const fetchOptionList = createAsyncThunk(
  "price/fetchOptionList",
  async ({ modelName }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `${ENDPOINT.OPTION_LIST}?modelName=${modelName}`
      );
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch Option List"
      );
    }
  }
);

const priceSlice = createSlice({
  name: "price",
  initialState: {
    productDetails: [],
    filters: "",
    paymentType: "Total",
    loading: false,
    Options: false,
    error: null,
  },
  reducers: {
    setFilters: (state, action) => {
      state.paymentType = action.payload;
    },
    resetFilters: (state) => {
      state.filters = "";
      // state.productDetails = [];
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchPrices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPrices.fulfilled, (state, action) => {
        state.loading = false;
        state.productDetails = action.payload;
      })
      .addCase(fetchPrices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchOptionList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOptionList.fulfilled, (state, action) => {
        state.loading = false;
        state.filters = action.payload;
      })
      .addCase(fetchOptionList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setFilters, resetFilters } = priceSlice.actions;

export default priceSlice.reducer;
