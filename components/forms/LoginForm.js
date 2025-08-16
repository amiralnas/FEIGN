import { Alert, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import DefaultButton from "../Buttons/DefaultButton";
import { authStore } from "../../store/AuthStore";
import DefaultTextInput from "../TextInputs/DefaultTextInput";
import { loginUser } from "../../services/AuthService";
import { toastShow } from "../../util/toastShow";
import { validateForm } from "../../util/validation";
import { COLORS } from "../../Constant/Colors";

const LoginForm = ({ style }) => {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const login = authStore((state) => state.login);

  const loginHandler = async () => {
    console.log(errors);
    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    // if (validationErrors) {
    //   toastShow("Hei", "Empty input", "danger", "warning");
    // }

    const response = await loginUser({
      email: form.username,
      password: form.password,
    });
    console.log(response);

    if (response.status === "success") {
      toastShow("Halo", "Please Welcome", "success", "checkmark");
      login();
    } else {
      toastShow("oalah", "Check Again!", "error", "close");
      // Alert.alert("fail", response.message);
    }
  };

  return (
    <View style={style}>
      <DefaultTextInput
        placeHolder={"Your Email"}
        placeholderTextColor={COLORS.acsend}
        style={styles.textInput}
        value={form.username}
        onChangeText={(val) => {
          setForm({ ...form, username: val });
        }}
      />
      {errors.username && (
        <Text style={{ color: "red" }}>{errors.username}</Text>
      )}
      <DefaultTextInput
        placeHolder={"Password"}
        placeholderTextColor={COLORS.acsend}
        style={styles.textInput}
        value={form.password}
        onChangeText={(val) => {
          setForm({ ...form, password: val });
        }}
        keyboardType={"numeric"}
        secureTextEntry={true}
        maxLength={6}
      />
      {errors.password && (
        <Text style={{ color: "red" }}>{errors.password}</Text>
      )}
      <DefaultButton
        style={styles.button}
        text={"Login"}
        onPress={() => loginHandler()}
      />
    </View>
  );
};

export default LoginForm;

const styles = StyleSheet.create({
  textInput: {
    marginBottom: 15,
    color: COLORS.acsend,
  },
  button: {
    marginTop: 10,
  },
});
