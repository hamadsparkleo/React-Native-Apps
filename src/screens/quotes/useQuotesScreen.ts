import { useCallback, useMemo } from 'react';

import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { fetchScreenQuotes } from '../../redux/quotesSlice';

export function useQuotesScreen() {
  const dispatch = useAppDispatch();
  const userQuotes = useAppSelector((state) => state.quotes.quotesList);
  const apiQuotes = useAppSelector((state) => state.quotes.screenQuotes);
  const loading = useAppSelector((state) => state.quotes.screenQuotesLoading);
  const error = useAppSelector((state) => state.quotes.screenQuotesError);

  const quotes = useMemo(
    () => [...userQuotes, ...apiQuotes],
    [userQuotes, apiQuotes],
  );

  const fetchQuotes = useCallback(() => {
    void dispatch(fetchScreenQuotes());
  }, [dispatch]);

  return {
    quotes,
    loading,
    error,
    fetchQuotes,
  };
}

export type useQuotesScreen = ReturnType<typeof useQuotesScreen>;
