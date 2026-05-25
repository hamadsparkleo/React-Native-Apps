import { StyleSheet } from 'react-native';


export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    flexDirection: 'column',
    backgroundColor: 'teal',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 40,
    alignSelf: 'stretch',
    zIndex: 1,
  },

  numberOfQuotesDisplayedText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '400',
    textAlign: 'center',
    fontStyle: 'italic',
  },

  quoteText: {
    color: 'white',
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  authorText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
    fontStyle: 'italic',
  },

  errorText: {
    color: '#ffcdd2',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },

  quoteFixedContainer: {
    height: 460,
    width: '100%',
    alignSelf: 'stretch',
    paddingHorizontal: 8,
    paddingBottom: 40,
  },

  quoteScroll: {
    flex: 1,
    width: '100%',
  },

  quoteScrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },

  quoteContentContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonsContainer: {
    width: '100%',
    alignItems: 'center',
  },

  spacer: {
    height: 20,
  },
});
