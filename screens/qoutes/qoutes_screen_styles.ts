import { StyleSheet } from 'react-native';

export const qoutes_screen_styles = StyleSheet.create({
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
    scroll_view: {
        flex: 1,
        flexDirection: 'column',
        alignItems: "flex-start",
        justifyContent: "flex-start",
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
});

