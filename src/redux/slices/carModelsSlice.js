import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ENDPOINT } from "../../utils/api/apiConfig";
import { axiosInstance } from "../../utils/axiosInstance";

export const fetchCarModels = createAsyncThunk(
  "models/fetchCarModels",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(ENDPOINT.MODELS);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch car models"
      );
    }
  }
);

export const fetchCarModelsVersion = createAsyncThunk(
  "models/fetchCarModelsVersion",
  async ({ modelName, modelType, productName }, { rejectWithValue }) => {
    try {
      const url = [ENDPOINT.MODELS, modelName, modelType].join("/");
      const { data } = await axiosInstance.get(url);
      return { data, productName };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Failed to fetch car model versions";
      return rejectWithValue(errorMessage);
    }
  }
);
export const fetchCarModelsVersionSpecs = createAsyncThunk(
  "models/fetchCarModelsVersionSpecs",
  async ({ modelName, modelType }, { rejectWithValue }) => {
    try {
      const url = [ENDPOINT.MODELS, modelName, modelType].join("/");
      const data = await axiosInstance.get(url);
      return data.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Failed to fetch car model versions";
      return rejectWithValue(errorMessage);
    }
  }
);

export const fetchCarModelsDetails = createAsyncThunk(
  "models/fetchCarModelsDetails",
  async (
    { modelName, modelType, productName, modelVersion, isStaticHeader },
    { rejectWithValue }
  ) => {
    try {
      const url = [ENDPOINT.MODELS, modelName, modelType, modelVersion].join(
        "/"
      );
      const { data } = await axiosInstance.get(url);
      return { data, productName, modelVersion, isStaticHeader };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Failed to fetch car model details";
      return rejectWithValue(errorMessage);
    }
  }
);

const carModelsSlice = createSlice({
  name: "models",
  initialState: {
    loading: false,
    error: null,
    modelList: [],
    modelsVersionListWithProduct: [],
    modelsVersionListWithoutProduct: [],
    modelsVersionListSpecs: [],
    modelsDetailsWithProduct: null,
    modelsDetailsWithoutProduct: null,
    modelsDetailsMap: {},
  },
  reducers: {
    resetCarModels: (state) => {
      state.error = null;
      state.modelsVersionListWithProduct = [];
      state.modelsVersionListWithoutProduct = [];
      state.modelsDetailsWithProduct = null;
      state.modelsDetailsWithoutProduct = null;
      state.modelsDetailsMap = {};
    },
    resetCarModelsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCarModels.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCarModels.fulfilled, (state, action) => {
        state.loading = false;
        state.modelList = action.payload || [];
      })
      .addCase(fetchCarModels.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCarModelsVersionSpecs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCarModelsVersionSpecs.fulfilled, (state, action) => {
        state.loading = false;
        state.modelsVersionListSpecs = action.payload || [];
      })
      .addCase(fetchCarModelsVersionSpecs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCarModelsVersion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCarModelsVersion.fulfilled, (state, action) => {
        state.loading = false;
        const { data, productName } = action.payload;
        const versions = Array.isArray(data) ? data : [];
        if (productName) {
          state.modelsVersionListWithProduct = versions;
        } else {
          state.modelsVersionListWithoutProduct = versions;
        }
      })
      .addCase(fetchCarModelsVersion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCarModelsDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCarModelsDetails.fulfilled, (state, action) => {
        state.loading = false;
        const { data, productName, modelVersion, isStaticHeader } =
          action.payload;

        if (isStaticHeader) {
          if (productName) {
            state.modelsDetailsWithProduct = data;
          } else {
            state.modelsDetailsWithoutProduct = data;
          }
        } else {
          state.modelsDetailsMap = {
            ...state.modelsDetailsMap,
            [modelVersion]: data,
          };
        }
      })
      .addCase(fetchCarModelsDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetCarModels, resetCarModelsError } = carModelsSlice.actions;
export default carModelsSlice.reducer;
