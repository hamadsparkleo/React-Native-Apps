import { StyleSheet } from 'react-native';

export const home_styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    flexDirection: 'column',
    backgroundColor: 'teal',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },

  qoute_text: {
    color: 'white',
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  author_text: {
    color: 'white',
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
    fontStyle: 'italic',
  },

  error_text: {
    color: '#ffcdd2',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },

  spacer: {
    height: 20,
  },
});
