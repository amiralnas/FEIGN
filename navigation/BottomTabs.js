import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, View, Text } from "react-native";
import HomeScreen from "../screens/Main-Screen/HomeScreen";
import ProfileScreen from "../screens/Main-Screen/ProfileScreen";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../Constant/Colors";
import { Drawer } from "react-native-paper";
import ProfileDrawer from "./Drawer";
import ExploreScreen from "../screens/Explore";
import PostScreen from "../screens/PostScreen";

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Home") iconName = "home-outline";
          else if (route.name === "explore") iconName = "compass-outline";
          else if (route.name === "post") iconName = "aperture";
          else if (route.name === "Profiledrawer") iconName = "person-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.secondary,
        tabBarInactiveTintColor: COLORS.acsend,
        tabBarStyle: {
          backgroundColor: COLORS.primer,
          // borderTopLeftRadius: 20,
          // borderTopRightRadius: 20,
          height: 60,
          paddingBottom: 8,
          elevation: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: 600,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Home" }}
      />
      <Tab.Screen
        name="explore"
        component={ExploreScreen}
        options={{ title: "Explore" }}
      />
      <Tab.Screen
        name="post"
        component={PostScreen}
        options={{
          title: "Post",
        }}
      />
      <Tab.Screen
        name="Profiledrawer"
        component={ProfileDrawer}
        options={{
          title: "Profile",
        }}
      />
    </Tab.Navigator>
  );
}

export default MyTabs;

const styles = StyleSheet.create({});
