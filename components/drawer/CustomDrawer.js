import { async } from "@firebase/util";
import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { View, Image, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Drawer } from "react-native-paper";
import { COLORS } from "../../Constant/Colors";
import { logOutuser } from "../../services/AuthService";
import { authStore } from "../../store/AuthStore";

function CustomDrawerContent(props) {
  const logout = authStore((state) => state.logOut);

  const logoutHandler = async () => {
    console.log("pressed");
    const response = await logOutuser();
    console.log(response);

    if (response.status === "success") {
      logout();
    }
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{ paddingTop: 0, flex: 1, }}
    >
      <View style={styles.logoContainer}>
        <Image source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }} />
        <Text style={styles.logoText}>FEIGN</Text>
      </View>

      <DrawerItemList {...props} />

      <View style={styles.logoutContainer}>
        <TouchableOpacity onPress={() => logoutHandler()} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    height: 140,
    backgroundColor: COLORS.primer,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  logoText: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.a
  },
  logoutContainer: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  logoutButton: {
    paddingVertical: 8,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: "500",
    color: "red",
  },
});

export default CustomDrawerContent;
