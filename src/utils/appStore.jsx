import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"
import feedReducer from "./feedSlice"
import requestReducer from "./requestslice"
import AllConnectionsReducer from "./AllConnections";
const appStore=configureStore({
    reducer:{
        user:userReducer,
        feed:feedReducer,
        request:requestReducer,
        connection:AllConnectionsReducer,
    },
});
export default appStore;