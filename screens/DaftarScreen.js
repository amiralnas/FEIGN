import { StyleSheet, Text, View } from "react-native";
import { window } from "../Constant/Size";
import React from "react";
import HighlightButton from "../components/Buttons/HighlightButton";
import SignUpForm from "../components/forms/SignUpForm";
import DefaultButton from "../components/Buttons/DefaultButton";
import { COLORS } from "../Constant/Colors";

const DaftarScreen = ({ navigation }) => {
  return (
    <View style={styles.signUpContainer}>
      <HighlightButton
        style={styles.loginHighButton}
        text={"Log In"}
        onPress={() => navigation.navigate("Login")}
      />
      <Text style={styles.headline}>FEIGN</Text>
      <Text style={styles.textSignUp}>Sign Up</Text>
      <SignUpForm style={styles.signUp} />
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

export default DaftarScreen;

const styles = StyleSheet.create({
  headline: {
    fontSize: 40,
    fontFamily: "times",
    color: COLORS.secondary,
  },
  signUpContainer: {
    height: window.height / 3,
    padding: 25,
  },
  loginHighButton: {
    alignSelf: "flex-end",
    marginTop: 10,
  },
  textSignUp: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 10,
    color: COLORS.secondary,
  },
  signUp: {
    marginTop: 40,
  },
  text: {
    margin: 40,
    textAlign: "center",
    color: COLORS.acsend,
  },
  socmedWrapper: {
    justifyContent: "space-around",
    flexDirection: "row",
  },
  socmedButton: {
    borderColor: COLORS.primer,
    borderWidth: 1,
    width: window.width / 2.7,
  },
  textButton: {
    color: COLORS.primer,
    fontSize: 15,
  },
});
