import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axiosInstance";
import { ENDPOINT } from "../../utils/api/apiConfig";

export const handleSubmitForm = createAsyncThunk(
  "contact",
  async ({ values, type }, { rejectWithValue }) => {
    try {
      const {
        title,
        firstName,
        lastName,
        email,
        number,
        dealerState,
        dealerCity,
        dealerDealership,
        detailIssue,
        comment,
        model,
        userPincode,
      } = values;
      const data = {
        type,
        title,
        firstName,
        lastName,
        email,
        number,
        dealerState,
        dealerCity,
        dealerDealership,
        detailIssue,
        comment,
        model,
        userPincode,
      };
      const payload = Object.fromEntries(
        Object.entries(data).filter(
          ([, value]) => value !== null && value !== undefined && value !== ""
        )
      );
      const response = await axiosInstance.post(ENDPOINT.CONTACT, payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        console.log("error.response", error.response),
        error.response?.data?.message || "Failed to fill contact form!"
      );
    }
  }
);

const contactSlice = createSlice({
  name: "contact",
  initialState: {
    loading: false,
    error: null,
  },
  reducers: {
    resetContactError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(handleSubmitForm.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(handleSubmitForm.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(handleSubmitForm.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetContactError } = contactSlice.actions;
export default contactSlice.reducer;
