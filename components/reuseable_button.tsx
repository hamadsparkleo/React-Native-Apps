import { Pressable, Text, View } from "react-native";
import { StyleSheet } from "react-native";

const ReuseableButton = ({
  onPress,
  buttonText,
}: {
  onPress: () => void;
  buttonText: string;
}) => {
  return (
    <Pressable onPress={onPress} style={button_styles.pressable}>
      <View style={button_styles.button_style}>
        <Text style={button_styles.button_text_style}>{buttonText}</Text>
      </View>
    </Pressable>
  );
};

const button_styles = StyleSheet.create({
  pressable: {
    alignSelf: "stretch",
  },
  button_style: {
    width: "100%",
    borderRadius: 20,
    backgroundColor: "black",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
  },
  button_text_style: {
    flexGrow: 1,
    color: "white",
    fontSize: 16,
    fontWeight: "400",
    textAlign: "center",
  },
});

export default ReuseableButton;
