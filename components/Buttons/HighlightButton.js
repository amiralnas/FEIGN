import { StyleSheet, Text, Pressable } from "react-native";
import React, { useState } from "react";
import { window } from "../../Constant/Size";
import { COLORS } from "../../Constant/Colors";

const HighlightButton = ({ style, text, onPress }) => {
  const [isPressed, setIsPressed] = useState(false);

  const stylePressed = (pressed) => {
    setIsPressed(pressed);
    return [styles.buttonContainer, style];
  };

  return (
    <Pressable onPress={onPress} style={({ pressed }) => stylePressed(pressed)}>
      <Text style={isPressed ? [styles.text, { color: "blue" }] : styles.text}>
        {text}
      </Text>
    </Pressable>
  );
};

export default HighlightButton;

const styles = StyleSheet.create({
  buttonContainer: {
    width: window.width / 4,
    height: window.height/10,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 17,
    color: COLORS.acsend
  },
});
