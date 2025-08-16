import { createDrawerNavigator } from "@react-navigation/drawer";
import { StyleSheet, SafeAreaView, Platform, StatusBar } from "react-native";
import { COLORS } from "../Constant/Colors";
import CustomDrawerContent from "../components/drawer/CustomDrawer";
import ProfileScreen from "../screens/Main-Screen/ProfileScreen";
import SettingScreen from "../screens/SettingScreen";

const Drawer = createDrawerNavigator();

function ProfileDrawer() {
  return (
    <SafeAreaView style={styles.drawerContainer}>
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerShown: false,
          drawerPosition: "right",
          drawerActiveBackgroundColor: COLORS.background,
          drawerActiveTintColor: COLORS.white,
          drawerStyle: {
            flex: 1,
            width: "100%",
            height: "100%",
          },
          drawerLabelStyle: {
            fontSize: 15,
            fontWeight: "500",
          },
        }}
      >
        <Drawer.Screen
          name="profile"
          component={ProfileScreen}
          options={{
            title: "Profile",
          }}
        />
        <Drawer.Screen
          name="setting"
          component={SettingScreen}
          options={{
            title: "Settings",
          }}
        />
      </Drawer.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  label: {
    textAlign: "right",
  },
  drawerContainer: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    backgroundColor: COLORS.white
  },
});

export default ProfileDrawer;
