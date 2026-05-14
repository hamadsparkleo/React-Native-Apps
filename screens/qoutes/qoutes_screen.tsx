import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlatList, Pressable, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { qoutes_screen_styles } from './qoutes_screen_styles';
import ReuseableTextCard from '../../components/reuseable_text_card';
import type { RootStackParamList } from '../../navigation/types';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useHomeScreenController } from '../home/HomeScreen.controller';

type QoutesScreenNavigation = NativeStackNavigationProp<RootStackParamList, 'QoutesScreen'>;

export default function QoutesScreen() {
  const navigation = useNavigation<QoutesScreenNavigation>();
  const { allQuotes } = useHomeScreenController();

  return (
    <SafeAreaView style={qoutes_screen_styles.container} edges={['top', 'left', 'right', 'bottom']}>
      
      <View style={qoutes_screen_styles.scroll_view}>
      <View style={qoutes_screen_styles.separator} />
      <View style={qoutes_screen_styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="chevron-back" size={28} color="#F5F0E6" />
        </Pressable>
        <Text style={qoutes_screen_styles.title}>All Quotes</Text> 
      </View>

        <View style={qoutes_screen_styles.separator} />
       <FlatList
      //  In flatlist key extractor, key must be unique
       data={allQuotes}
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
           <ReuseableTextCard text={{ text: item.text }} />
         </Pressable>
       )}
       keyExtractor={(item) => item.id}
       ListEmptyComponent={<Text>No qoutes found. Try adding some!</Text>}
       ItemSeparatorComponent={
        () => <View style={qoutes_screen_styles.separator} />
       }
       />
      </View>
    </SafeAreaView>
  );
}