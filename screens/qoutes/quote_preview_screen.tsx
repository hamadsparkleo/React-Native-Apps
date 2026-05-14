import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

import type { RootStackParamList } from '../../navigation/types';
import { quote_preview_screen_styles as styles } from './quote_preview_screen_styles';

type Props = NativeStackScreenProps<RootStackParamList, 'QuotePreview'>;

export default function QuotePreviewScreen({ route, navigation }: Props) {
  const { quote, author } = route.params;
  const displayAuthor = author.trim() !== '' ? author.trim() : 'Anonymous';

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="chevron-back" size={28} color="#F5F0E6" />
        </Pressable>
        <Text style={styles.backLabel}>Quotes</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.stage}>
          <View style={styles.frameOuter}>
            <View style={styles.frameInner}>
              <View style={styles.cornerRow}>
                <Text style={styles.cornerMark}>◆</Text>
                <Text style={styles.cornerMark}>◆</Text>
              </View>

              <Text style={styles.watermark} accessible={false}>
                {'\u201C'}
              </Text>

              <View style={styles.quoteBlock}>
                <View style={styles.accentBar} />
                <Text style={styles.quoteText}>&ldquo;{quote}&rdquo;</Text>
              </View>

              <View style={styles.authorSection}>
                <View style={styles.authorRule} />
                <Text style={styles.authorLabel}>Spoken by</Text>
                <Text style={styles.authorName}>{displayAuthor}</Text>
              </View>

              <View style={styles.bottomCornerRow}>
                <Text style={styles.cornerMark}>◆</Text>
                <Text style={styles.cornerMark}>◆</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
