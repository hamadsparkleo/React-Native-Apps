import { useCallback } from 'react';

import type { Quote } from '../../models';
import type { QuoteListItem } from '../../redux/quotes_slice';

import { useAppSelector, useAppDispatch } from '../../redux/hooks';
import { fetchDailyQuote } from '../../redux/quotes_slice';

export type HomeScreenController = {
  /** True while the GET request is in flight */
  loading: boolean;
  /** User-facing error text after a failed request, or `null` when there is no error */
  error: string | null;
  /** Today's quote from the API, or `null` before load / on failure */
  quote: Quote | null;

  allQuotes: QuoteListItem[];
  /** Dispatches the daily-quote async thunk (safe to call from effects and buttons). */
  getApiResponse: () => void;
};

/**
 * Home screen controller: reads daily quote + list from Redux; use {@link getApiResponse}
 * inside `useEffect` or button handlers — never dispatch thunks during render.
 */
export function useHomeScreenController(): HomeScreenController {
  const loading = useAppSelector((state) => state.quotes.loading);
  const error = useAppSelector((state) => state.quotes.error);
  const quote = useAppSelector((state) => state.quotes.dailyQuote);
  const allQuotes = useAppSelector((state) => state.quotes.quotesList);
  const dispatch = useAppDispatch();

  const getApiResponse = useCallback(() => {
    void dispatch(fetchDailyQuote());
  }, [dispatch]);

  return {
    loading,
    error,
    quote,
    allQuotes,
    getApiResponse,
  };
}
