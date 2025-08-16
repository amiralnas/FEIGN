import { StyleSheet, View } from "react-native";
import React, { useState } from "react";
import DefaultTextInput from "../TextInputs/DefaultTextInput";
import DefaultButton from "../Buttons/DefaultButton";
import { createUsers } from "../../services/AuthService";
import { COLORS } from "../../Constant/Colors";
import { validateForm } from "../../util/validation";
import { toastShow } from "../../util/toastShow";

const SignUpForm = ({ style }) => {
  const [signUp, setSignUp] = useState({
    email: "",
    userName: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const signUpHandler = async () => {
    const validationError = validateForm(signUp);
    setErrors(validationError);

    if (validationError) {
      toastShow("Hei", "Empty input", "danger", "warning");
      return;
    }

    const response = await createUsers({
      email: signUp.email,
      password: signUp.password,
    });
    console.log(response);
  };

  return (
    <View style={style}>
      <DefaultTextInput
        style={styles.inputSignUp}
        placeHolder={"Your Email"}
        placeholderTextColor={COLORS.acsend}
        value={signUp.email}
        onChangeText={(eMail) => {
          setSignUp({ ...signUp, email: eMail });
        }}
      />
      <DefaultTextInput
        style={styles.inputSignUp}
        placeHolder={"Name"}
        placeholderTextColor={COLORS.acsend}
        value={signUp.userName}
        onChangeText={(name) => {
          setSignUp({ ...signUp, userName: name });
        }}
      />
      <DefaultTextInput
        style={styles.inputSignUp}
        placeHolder={"Password"}
        placeholderTextColor={COLORS.acsend}
        value={signUp.password}
        onChangeText={(pass) => {
          setSignUp({ ...signUp, password: pass });
        }}
        keyboardType={"numeric"}
        maxLength={6}
      />
      <DefaultButton
        style={styles.button}
        text={"Sign Up"}
        onPress={() => signUpHandler()}
      />
    </View>
  );
};

export default SignUpForm;

const styles = StyleSheet.create({
  inputSignUp: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
  },
});
