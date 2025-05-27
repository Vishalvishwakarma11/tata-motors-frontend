import { configureStore } from "@reduxjs/toolkit";
import commonReducer from "./slices/commonSlice";
import serviceReducer from "./slices/serviceSlice";
import carModelsReducer from "./slices/carModelsSlice";
import contactReducer from "./slices/contactSlice";
import priceReducer from "./slices/priceSlice";
import listReducer from "./slices/listSlice";
import mapReducer from "./slices/mapSlice";

export default configureStore({
  reducer: {
    common: commonReducer,
    service: serviceReducer,
    models: carModelsReducer,
    contact: contactReducer,
    price: priceReducer,
    list: listReducer,
    map: mapReducer,
  },
});
