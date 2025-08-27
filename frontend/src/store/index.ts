import { configureStore } from '@reduxjs/toolkit';
import { dataApi } from '../services/data';

const store = configureStore({
    reducer : {
        // Add the generated reducer as a specific top-level slice
        // dataApi is responsible for fetching data from the server
        [dataApi.reducerPath] : dataApi.reducer
    },
    // Adding the api middleware enables caching, invalidation, polling,
    // and other useful features of `rtk-query`.
    middleware : (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(dataApi.middleware)
});

export default store;