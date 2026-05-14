import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ReuseableButton from '../../components/reuseable_button';
import type { RootStackParamList } from '../../navigation/types';
import { useHomeScreenController } from './HomeScreen.controller';
import { home_styles } from './HomeScreen.styles';

type HomeScreenNavigation = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigation>();
  const { loading, error, quote, getApiResponse } = useHomeScreenController();

  // Use effect to dispatch the daily quote async thunk when screen loads
  useEffect(() => {
    getApiResponse();
  }, [getApiResponse]);

  return (
    <SafeAreaView style={home_styles.container} edges={['top', 'right', 'left', 'bottom']}>

      {loading ? (
        <ActivityIndicator size={60} color="#ffffff" />
      ) : error ? (
      
        <>
          <Text style={home_styles.error_text}>{error}</Text>
          <View style={home_styles.spacer} />
          <View style={home_styles.spacer} />
          <ReuseableButton onPress={() => void getApiResponse()} buttonText="Retry" />
        </>
      ) : (
        <>
          <Text style={home_styles.qoute_text}>&ldquo;{quote?.text}&rdquo;</Text>
          <View style={home_styles.spacer} />
          <Text style={home_styles.author_text}>~ {quote?.author}</Text>
        </>
      )}

      <View style={home_styles.spacer} />
      <View style={home_styles.spacer} />
      <View style={home_styles.spacer} />
      <View style={home_styles.spacer} />
      <View style={home_styles.spacer} />


      {!loading && !error && (
        <>
          <ReuseableButton onPress={() => void getApiResponse()} buttonText="Get New Qoute" />
          <View style={home_styles.spacer} />
          <View style={home_styles.spacer} />
          <ReuseableButton onPress={() => navigation.navigate('QoutesScreen')} buttonText="See All Qoutes" />
        </>
      )}
     

    </SafeAreaView>
  );
}
