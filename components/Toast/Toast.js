import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../Constant/Colors";
import { size } from "../../Constant/Size";

export const ToastConfig = {
  costumeToast: ({ props, text1, text2 }) => {
    return (
      <View
        style={[
          styles.toastContainer,
          props.jenis === "danger" ||
          props.jenis === "error" ||
          props.jenis === "success"
            ? { backgroundColor: COLORS.secondary }
            : props.jenis === "info"
            ? { backgroundColor: COLORS.info }
            : { backgroundColor: COLORS.succes },
        ]}
      >
        <View style={styles.iconContainer}>
          <Ionicons
            name={props.icon}
            size={size.xl}
            color={
              props.jenis === "danger" ||
              props.jenis === "error" ||
              props.jenis === "success"
                ? COLORS.primer
                : props.jenis === "info"
                ? COLORS.info
                : "green"
            }
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.text}>{text2}</Text>
        </View>
      </View>
    );
  },
};

const styles = StyleSheet.create({
  toastContainer: {
    width: "85%",
    elevation: 3,
    borderRadius: 15,
    flexDirection: "row",
  },
  iconContainer: {
    padding: size.md,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  text: {
    color: COLORS.primer,
    padding: size.md,
    fontSize: 15,
    fontWeight: "bold",
    alignItems: "center",
  },
});
