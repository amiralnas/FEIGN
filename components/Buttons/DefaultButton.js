import { StyleSheet, Text, View, Pressable } from "react-native";
import { window } from "../../Constant/Size";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { COLORS } from "../../Constant/Colors";

const DefaultButton = ({
  text,
  logo,
  style,
  color,
  size,
  textStyle,
  onPress,
}) => {
  return (
    <View style={[styles.buttonWrapper, style]}>
      <Pressable
        style={styles.loginContainer}
        onPress={onPress}
        android_ripple={{ color: COLORS.gray }}
      >
        <Ionicons name={logo} color={color} size={size} />
        <Text style={[styles.loginText, textStyle]}>{text}</Text>
      </Pressable>
    </View>
  );
};

export default DefaultButton;

const styles = StyleSheet.create({
  buttonWrapper: {
    overflow: "hidden",
    backgroundColor: COLORS.secondary,
    borderRadius: 30,
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    padding: 10,
  },
  loginText: {
    color: COLORS.primer,
    fontSize: 19,
  },
});
