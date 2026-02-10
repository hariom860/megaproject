import { configureStore } from "@reduxjs/toolkit";
import authSlice from './authstore';

 const store = configureStore({
reducer:{
      auth:authSlice,
}

 });

 export default store;