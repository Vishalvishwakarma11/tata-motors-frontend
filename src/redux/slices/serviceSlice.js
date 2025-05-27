import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axiosInstance";

export const fetchPopularCat = createAsyncThunk(
  "service/popularCat",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/category/getPopularcat");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch popular categories"
      );
    }
  }
);
export const fetchCategory = createAsyncThunk(
  "service/category",
  async ({ category_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/user/getData", {
        tableName: "category",
        where: [
          {
            field: "category_id",
            operator: "=",
            value: category_id,
          },
        ],
      });
      return response.data.data[0]?.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch categories"
      );
    }
  }
);

const serviceSlice = createSlice({
  name: "service",
  initialState: {
    loading: false,
    error: null,
    popularCat: [],
    category: [],
  },
  reducers: {
    resetService: (state) => {
      state.error = null;
      state.category = [];
      state.popularCat = [];
      state.category = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPopularCat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPopularCat.fulfilled, (state, action) => {
        state.loading = false;
        state.popularCat = action.payload;
      })
      .addCase(fetchPopularCat.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.category = action.payload;
      })
      .addCase(fetchCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetService } = serviceSlice.actions;
export default serviceSlice.reducer;
