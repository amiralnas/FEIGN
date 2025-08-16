import { StyleSheet, Text, View, SafeAreaView, StatusBar, ToastAndroid } from "react-native";
import { Toast } from "react-native-toast-message/lib/src/Toast";
import Navigation from "./navigation/Navigation";
import * as SplashScreen from 'expo-splash-screen'
import { ToastConfig } from "./components/Toast/Toast";

SplashScreen.preventAutoHideAsync()

export default function App() {
  return (
    <>
      <Navigation />
      <StatusBar style="auto" hidden/>
      <Toast config={ToastConfig}/>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
