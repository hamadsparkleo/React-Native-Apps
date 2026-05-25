import { Text, View, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const ReusableTextCard = ({ text }: { text: { text: string } }) => {
  return (
    <View style={styles.card}>
      <View style={styles.textContainer}>
        <Text style={styles.mainText} numberOfLines={3}>{text.text}</Text>
      </View>
      <View style={styles.iconContainer}>
        <Ionicons name="arrow-forward" size={20} color="black" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'gray',
  },
  textContainer: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    marginRight: 10,
    justifyContent: 'center',
  },
  iconContainer: {
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainText: {
    flexShrink: 1,
    fontSize: 20,
    color: 'black',
  },
  subText: {
    fontSize: 16,
    color: 'gray',
  },
});

export default ReusableTextCard;
