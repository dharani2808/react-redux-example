import { configureStore } from "@reduxjs/toolkit";
import customerReducer from './slices/customerSlice';

export const store = configureStore({
    
    //if devtools is false, the browser data is not shown in broswer
    devTools:true,
    reducer: {
        customers: customerReducer
    }
});
