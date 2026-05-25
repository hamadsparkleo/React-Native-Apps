import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DrawerMenuButton from '../../components/drawerMenuButton';
import { aboutUsScreenStyles, aboutUsScreenStyles as styles } from './aboutUsScreen.styles';

export default function AboutUsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={aboutUsScreenStyles.header}>
          <DrawerMenuButton />
          <Text style={aboutUsScreenStyles.title}>About Us</Text>
        </View>
        <View style={aboutUsScreenStyles.separator} />

        <View style={styles.card}>
          <Text style={styles.bodyText}>
            Teal Quote is a calm, simple space to discover meaningful quotes and keep your daily
            inspiration going.
          </Text>
          <Text style={styles.bodyText}>
            You can refresh for new lines, browse collected quotes, and preview each quote in a
            clean reading layout.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Credits</Text>
          <Text style={styles.bodyText}>
            Quote data is provided by the ZenQuotes API. Credit and thanks to ZenQuotes for making
            this content available.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
