import { StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React from "react";

const IconButton = ({ onPress, logo, size, color, style }) => {
  return (
    <View>
      <Pressable onPress={onPress}>
        <Ionicons name={logo} color={color} size={size} />
      </Pressable>
    </View>
  );
};

export default IconButton;

const styles = StyleSheet.create({});
