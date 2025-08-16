import { StyleSheet, TextInput, View, Text } from "react-native";
import { useEffect, useState } from "react";
import React from "react";
import HighlightButton from "../Buttons/HighlightButton";
import { COLORS } from "../../Constant/Colors";

const DefaultTextInput = ({
  style,
  textStyle,
  placeHolder,
  keyboardType,
  onChangeText,
  value,
  secureTextEntry,
  maxLength,
  placeholderTextColor,
  color
}) => {
  return (
    <View style={[styles.inputContainer, style]}>
      <TextInput
        style={[styles.input, textStyle]}
        onChangeText={onChangeText}
        value={value}
        placeholder={placeHolder}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        maxLength={maxLength}
        placeholderTextColor={placeholderTextColor}
      />
    </View>
  );
};

export default DefaultTextInput;

const styles = StyleSheet.create({
  inputContainer: {
    alignItems: "center",
  },
  input: {
    width: "100%",
    borderBottomWidth: 1,
    borderColor: COLORS.secondary
  },
});
