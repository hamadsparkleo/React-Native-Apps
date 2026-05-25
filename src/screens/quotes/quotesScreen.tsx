import { useNavigation } from '@react-navigation/native';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import DrawerMenuButton from '../../components/drawerMenuButton';
import ReusableButton from '../../components/reusableButton';
import ReusableTextCard from '../../components/reusableTextCard';
import { QUOTES_SCREEN_PAGE_SIZE } from '../../constants/apiConfig';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';
import type { QuotesScreenNavigationProp } from '../../navigation/types';
import type { QuoteListItem } from '../../redux/quotesSlice';
import { quotesScreenStyles } from './quotesScreenStyles';
import { useQuotesScreen } from './useQuotesScreen';

const TAB_BAR_CLEARANCE = 110;

export default function QuotesScreen() {
  const navigation = useNavigation<QuotesScreenNavigationProp>();
  const { quotes, loading, error, fetchQuotes } = useQuotesScreen();
  const { isDesktop } = useResponsiveLayout();
  const [currentPage, setCurrentPage] = useState(1);
  const listRef = useRef<FlatList<QuoteListItem>>(null);

  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]);

  const totalPages = Math.max(1, Math.ceil(quotes.length / QUOTES_SCREEN_PAGE_SIZE));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [currentPage]);

  const pageQuotes = useMemo(() => {
    const start = (currentPage - 1) * QUOTES_SCREEN_PAGE_SIZE;
    return quotes.slice(start, start + QUOTES_SCREEN_PAGE_SIZE);
  }, [quotes, currentPage]);

  const pageNumbers = useMemo(
    () => Array.from({ length: totalPages }, (_, index) => index + 1),
    [totalPages],
  );

  return (
    <SafeAreaView style={quotesScreenStyles.container} edges={['top', 'left', 'right', 'bottom']}>
      <View style={quotesScreenStyles.scrollView}>
        <View style={quotesScreenStyles.separator} />
        <View style={quotesScreenStyles.header}>
          <DrawerMenuButton />
          <Text style={quotesScreenStyles.title}>All Quotes</Text>
        </View>

        <View style={quotesScreenStyles.separator} />

        {loading ? (
          <ActivityIndicator size="large" color="#F5F0E6" style={quotesScreenStyles.loader} />
        ) : error ? (
          <>
            <Text style={quotesScreenStyles.messageText}>{error}</Text>
            <View style={quotesScreenStyles.separator} />
            <ReusableButton onPress={() => void fetchQuotes()} buttonText="Try Again" />
          </>
        ) : (
          <>
            <FlatList
              ref={listRef}
              style={quotesScreenStyles.list}
              data={pageQuotes}
              contentContainerStyle={
                !isDesktop && totalPages <= 1
                  ? { paddingBottom: TAB_BAR_CLEARANCE }
                  : undefined
              }
              renderItem={({ item }) => (
                <Pressable
                  onPress={() =>
                    navigation.navigate('QuotePreview', {
                      quote: item.text,
                      author: item.author,
                    })
                  }
                  accessibilityRole="button"
                  accessibilityLabel={`Open quote preview${item.author ? `, by ${item.author}` : ''}`}
                  android_ripple={{ color: 'rgba(0, 128, 128, 0.15)' }}
                >
                  <ReusableTextCard text={{ text: item.text }} />
                </Pressable>
              )}
              keyExtractor={(item) => item.id}
              ListEmptyComponent={
                <Text style={quotesScreenStyles.messageText}>
                  No quotes found. Try again later.
                </Text>
              }
              ItemSeparatorComponent={() => <View style={quotesScreenStyles.separator} />}
            />

            {quotes.length > 0 && totalPages > 1 ? (
              <View
                style={[
                  quotesScreenStyles.pagination,
                  !isDesktop && { paddingBottom: TAB_BAR_CLEARANCE },
                ]}
              >
                {pageNumbers.map((page) => {
                  const isActive = page === currentPage;
                  return (
                    <Pressable
                      key={page}
                      onPress={() => setCurrentPage(page)}
                      style={[
                        quotesScreenStyles.pageButton,
                        isActive && quotesScreenStyles.pageButtonActive,
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Go to page ${page}`}
                      accessibilityState={{ selected: isActive }}
                    >
                      <Text
                        style={[
                          quotesScreenStyles.pageButtonText,
                          isActive && quotesScreenStyles.pageButtonTextActive,
                        ]}
                      >
                        {page}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            ) : null}
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
