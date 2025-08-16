import { StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import LoginScreen from "../screens/LoginScreen";
import DaftarScreen from "../screens/DaftarScreen";
import React, { useEffect } from "react";
import { authStore } from "../store/AuthStore";
import MyTabs from "./BottomTabs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SplashScreen from "expo-splash-screen";
import { COLORS } from "../Constant/Colors";

const Stack = createNativeStackNavigator();

const Navigation = () => {
  const isAuthenticated = authStore((state) => state.isAuthenticated);
  const login = authStore((state) => state.login);

  const readToken = async () => {
    try {
      const storedToken = await AsyncStorage.getItem("token");
      if (storedToken) {
        login();
      }
    } catch (e) {
      console.error(e);
    } finally {
      SplashScreen.hideAsync();
    }
  };

  useEffect(() => {
    readToken();
  }, []);

  const Stacks = {
    loginStack: () => {
      return (
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: styles.content
          }}
        >
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="SignUp" component={DaftarScreen} />
        </Stack.Navigator>
      );
    },
    MainStack: () => {
      return (
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Main" component={MyTabs} />
        </Stack.Navigator>
      );
    },
  };

  return (
    <NavigationContainer>
      {isAuthenticated ? <Stacks.MainStack /> : <Stacks.loginStack />}
    </NavigationContainer>
  );
};

export default Navigation;

const styles = StyleSheet.create({
  content:{
    backgroundColor : COLORS.primer
  }
});
