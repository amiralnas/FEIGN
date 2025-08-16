import { StyleSheet, Text, View } from "react-native";
import { window } from "../Constant/Size";
import HighlightButton from "../components/Buttons/HighlightButton";
import React from "react";
import DefaultButton from "../components/Buttons/DefaultButton";
import LoginForm from "../components/forms/LoginForm";
import { COLORS } from "../Constant/Colors";
import { useFonts } from "expo-font";

const LoginScreen = ({ navigation }) => {
  return (
    <View style={styles.loginContainer}>
      <HighlightButton
        style={styles.highButton}
        text={"Sign Up"}
        onPress={() => navigation.navigate(`SignUp`)}
      />
      <Text style={styles.headline}>FEIGN</Text>
      <Text style={styles.textTitle}>Login</Text>
      <LoginForm style={styles.login} />
      <Text style={styles.text}>Or sign up with social account</Text>
      <View style={styles.socmedWrapper}>
        <DefaultButton
          style={styles.socmedButton}
          logo={"logo-facebook"}
          color={COLORS.primer}
          size={20}
          text={"Facebook"}
          textStyle={styles.textButton}
        />
        <DefaultButton
          style={styles.socmedButton}
          logo={"logo-twitter"}
          color={COLORS.primer}
          size={20}
          text={"Twitter"}
          textStyle={styles.textButton}
        />
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  headline: {
    fontSize: 40,
    fontFamily: "times",
    color: COLORS.secondary
  },
  loginContainer: {
    height: window.height / 3,
    padding: 25,
  },
  loginButton: {
    marginTop: 30,
  },
  textTitle: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 10,
    color: COLORS.secondary,
  },
  highButton: {
    alignSelf: "flex-end",
    marginTop: 10,
  },
  text: {
    margin: 40,
    textAlign: "center",
    color: COLORS.acsend,
  },
  textInput: {
    padding: 10,
  },
  login: {
    marginTop: 40,
  },
  textButton: {
    fontSize: 15,
  },
  socmedWrapper: {
    justifyContent: "space-around",
    flexDirection: "row",
  },
  socmedButton: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.primer,
    borderWidth: 1,
    width: window.width / 2.7,
  },
});
