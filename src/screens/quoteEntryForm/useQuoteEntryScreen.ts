import { useCallback, useMemo, useRef, useState } from 'react';

import { useAppDispatch } from '../../redux/hooks';
import { addQuote } from '../../redux/quotesSlice';
import { ReusableModalHandle } from '../../components/reusableModal';

export type QuoteCategory = 'Inspiration' | 'Wisdom' | 'Humor';

export const QUOTE_CATEGORY_OPTIONS: readonly QuoteCategory[] = [
  'Inspiration',
  'Wisdom',
  'Humor',
] as const;

export type AddToTableChoice = 'yes' | 'no';

export function useQuoteEntryScreen() {
  const dispatch = useAppDispatch();
  const confirmationModalRef = useRef<ReusableModalHandle>(null);

  const [authorName, setAuthorName] = useState('');
  const [quoteNumber, setQuoteNumber] = useState('');
  const [quote, setQuote] = useState('');
  const [category, setCategory] = useState<QuoteCategory | null>(null);
  const [addToTable, setAddToTable] = useState<AddToTableChoice | null>(null);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const isValid = useMemo(
    () =>
      authorName.trim() !== '' &&
      quoteNumber.trim() !== '' &&
      quote.trim() !== '' &&
      category !== null &&
      addToTable !== null,
    [authorName, quoteNumber, quote, category, addToTable],
  );

  const resetForm = useCallback(() => {
    setAuthorName('');
    setQuoteNumber('');
    setQuote('');
    setCategory(null);
    setAddToTable(null);
    setCategoryOpen(false);
    setError('');
    setSuccessMessage('');
  }, []);

  const toggleCategoryOpen = useCallback(() => {
    setCategoryOpen((prev) => !prev);
  }, []);

  const selectCategory = useCallback((next: QuoteCategory) => {
    setCategory(next);
    setCategoryOpen(false);
  }, []);

  const selectAddToTable = useCallback((next: AddToTableChoice) => {
    setAddToTable(next);
  }, []);

  const save = useCallback(() => {
    setError('');
    setSuccessMessage('');

    if (!isValid) {
      setError('Please fill in every field before saving.');
      return;
    }

    const shouldAddToTable = addToTable === 'yes';

    if (shouldAddToTable) {
      dispatch(
        addQuote({
          text: quote.trim(),
          author: authorName.trim(),
          html: '',
        }),
      );
    }

    resetForm();

    setSuccessMessage(
      shouldAddToTable ? 'Quote saved and added to the list.' : 'Quote saved.',
    );
    
  }, [addToTable, authorName, dispatch, isValid, quote, resetForm]);
  
  const openConfirmationModal = useCallback(() => {
    confirmationModalRef.current?.open();
  }, []);

  const confirmSave = useCallback(() => {
    save();
  }, [save]);




  return {
    authorName,
    setAuthorName,
    quoteNumber,
    setQuoteNumber,
    quote,
    setQuote,
    category,
    selectCategory,
    categoryOpen,
    toggleCategoryOpen,
    addToTable,
    selectAddToTable,
    error,
    successMessage,
    isValid,
    resetForm,
    openConfirmationModal,
    confirmSave,
    confirmationModalRef
  };
}

export type UseQuoteEntryScreen = ReturnType<typeof useQuoteEntryScreen>;
