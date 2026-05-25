import { createSlice, createAsyncThunk, nanoid, PayloadAction } from '@reduxjs/toolkit';
import type { Quote } from '../models';
import { apiGet, isApiSuccess } from '../services/api';
import { parseQuoteApiResponse } from '../models';
import { ZEN_QUOTES_BULK_URL, ZEN_QUOTES_TODAY_URL } from '../constants/apiConfig';

/** Quote as stored in the list — includes a stable key for lists (API has no id). */
export type QuoteListItem = Quote & { readonly id: string };

interface QuotesState {
  quotesList: QuoteListItem[];
  screenQuotes: QuoteListItem[];
  dailyQuote: Quote | null;
  loading: boolean;
  error: string | null;
  screenQuotesLoading: boolean;
  screenQuotesError: string | null;
}

const initialState: QuotesState = {
  quotesList: [],
  screenQuotes: [],
  dailyQuote: null,
  loading: false,
  error: null,
  screenQuotesLoading: false,
  screenQuotesError: null,
};

async function fetchSingleDailyQuote(): Promise<Quote> {
  const response = await apiGet(ZEN_QUOTES_TODAY_URL);
  if (isApiSuccess(response)) {
    const quote = parseQuoteApiResponse(response.data)[0];
    if (quote) {
      return quote;
    }
    throw new Error('No quote in response');
  }
  throw new Error(response.message);
}

export const fetchDailyQuote = createAsyncThunk('quotes/fetchDailyQuote', async () => {
  return [await fetchSingleDailyQuote()];
});

export const fetchScreenQuotes = createAsyncThunk('quotes/fetchScreenQuotes', async () => {
  const response = await apiGet(ZEN_QUOTES_BULK_URL);
  if (isApiSuccess(response)) {
    return parseQuoteApiResponse(response.data).map(
      (quote) => ({ ...quote, id: nanoid() }) satisfies QuoteListItem,
    );
  }
  throw new Error(response.message);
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
  extraReducers: (builder) => {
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
    builder.addCase(fetchScreenQuotes.pending, (state) => {
      state.screenQuotes = [];
      state.screenQuotesLoading = true;
      state.screenQuotesError = null;
    });
    builder.addCase(fetchScreenQuotes.fulfilled, (state, action) => {
      state.screenQuotesLoading = false;
      state.screenQuotes = action.payload;
    });
    builder.addCase(fetchScreenQuotes.rejected, (state, action) => {
      state.screenQuotesLoading = false;
      state.screenQuotesError = action.error.message ?? 'Failed to fetch quotes';
    });
  },
});

export const { addQuote } = quotesSlice.actions;
export default quotesSlice.reducer;
