import { StyleSheet } from 'react-native';

export const quotesScreenStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    marginLeft: 10,
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingHorizontal: 30,
    paddingVertical: 10,
    gap: 10,
  },
  container: {
    height: '100%',
    width: '100%',
    flexDirection: 'column',
    backgroundColor: 'teal',
  },
  separator: {
    height: 10,
  },
  list: {
    flex: 1,
    alignSelf: 'stretch',
    width: '100%',
  },
  loader: {
    marginTop: 24,
    alignSelf: 'center',
  },
  footerLoader: {
    marginTop: 16,
    marginBottom: 8,
    alignSelf: 'center',
  },
  messageText: {
    color: '#ffcdd2',
    fontSize: 16,
    textAlign: 'center',
    alignSelf: 'stretch',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    paddingTop: 16,
    paddingBottom: 8,
    alignSelf: 'stretch',
  },
  pageButton: {
    minWidth: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F5F0E6',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  pageButtonActive: {
    backgroundColor: '#F5F0E6',
  },
  pageButtonText: {
    color: '#F5F0E6',
    fontSize: 16,
    fontWeight: '600',
  },
  pageButtonTextActive: {
    color: 'teal',
  },
});
