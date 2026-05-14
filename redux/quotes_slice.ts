import { createSlice, createAsyncThunk, nanoid, PayloadAction } from '@reduxjs/toolkit';
import type { Quote } from '../models';
import { apiGet, isApiSuccess } from '../services/api';
import { parseQuoteApiResponse } from '../models';

const ZEN_QUOTES_TODAY_URL = 'https://zenquotes.io/api/today';

/** Quote as stored in the list — includes a stable key for lists (API has no id). */
export type QuoteListItem = Quote & { readonly id: string };

interface QuotesState {
  quotesList: QuoteListItem[];
  dailyQuote: Quote | null;
  loading: boolean;
  error: string | null;
}

const initialState: QuotesState = {
  quotesList: [],
  dailyQuote: null,
  loading: false,
  error: null,
};

// Method to fetch the daily quote from the API
export const fetchDailyQuote = createAsyncThunk('quotes/fetchDailyQuote', async () => {
  const response = await apiGet(ZEN_QUOTES_TODAY_URL);
  if (isApiSuccess(response)) {
    return parseQuoteApiResponse(response.data);
  } else {
    throw new Error(response.message);
  }
});




export const quotesSlice = createSlice({
  name: 'quotes',
  initialState,
  reducers: {
    addQuote: {
      reducer: (state, action: PayloadAction<QuoteListItem>) => {
        state.quotesList.unshift(action.payload);
      },
      prepare: (quote: Quote) => ({
        payload: { ...quote, id: nanoid() } satisfies QuoteListItem,
      }),
    },
  },
  extraReducers:(builder)=>{
    builder.addCase(fetchDailyQuote.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchDailyQuote.fulfilled, (state, action) => {
      state.loading = false;
      const daily = action.payload[0] ?? null;
      state.dailyQuote = daily;
      if (daily) {
        state.quotesList.unshift({ ...daily, id: nanoid() });
      }
    });
    builder.addCase(fetchDailyQuote.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? 'Failed to fetch quote';
    });
  }
});

export const { addQuote } = quotesSlice.actions;
export default quotesSlice.reducer;

