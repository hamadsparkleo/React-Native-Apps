import { Pressable, Text, View } from 'react-native';
import { StyleSheet } from 'react-native';

const ReusableButton = ({
  onPress,
  buttonText,
  isLoading = false,
}: {
  onPress: () => void;
  buttonText: string;
  isLoading?: boolean;
}) => {
  return (
    <Pressable onPress={isLoading ? null : onPress} style={buttonStyles.pressable}>
      <View style={isLoading ? buttonStyles.disabledButtonStyle : buttonStyles.buttonStyle}>
        <Text style={ buttonStyles.buttonTextStyle}>{buttonText}</Text>
      </View>
    </Pressable>
  );
};

const buttonStyles = StyleSheet.create({
  pressable: {
    alignSelf: 'stretch',
  },
  buttonStyle: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  disabledButtonStyle: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    opacity: 0.5,
  },
  buttonTextStyle: {
    flexGrow: 1,
    color: 'white',
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
  },
});

export default ReusableButton;
