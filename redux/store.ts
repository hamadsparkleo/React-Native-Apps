import { configureStore } from '@reduxjs/toolkit';
import quotesReducer from './quotes_slice';

export const store = configureStore({
    reducer: {
        quotes: quotesReducer,
    }
});

// Infer types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;