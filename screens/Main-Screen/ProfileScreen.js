import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React from "react";
import { userData } from "../../Constant/DummyData";
import { useNavigation } from "@react-navigation/native";
import IconButton from "../../components/Buttons/IconButton";
import { COLORS } from "../../Constant/Colors";

const ProfileScreen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.profileHeader}>Profile</Text>
        <IconButton
          logo={"menu"}
          size={30}
          color={COLORS.secondary}
          onPress={() => navigation.toggleDrawer()}
        />
      </View>
      <View style={styles.profile}>
        <Image source={{ uri: userData.avatar }} style={styles.avatar} />
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.posts}</Text>
            <Text style={styles.statLabel}>Post</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.followers}</Text>
            <Text styles={styles.statLabel}>follower</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.following}</Text>
            <Text style={styles.statLabel}>following</Text>
          </View>
        </View>
      </View>

      <Text style={styles.name}>{userData.name}</Text>
      <Text style={styles.bio}>{userData.bio}</Text>

      <TouchableOpacity style={styles.editButton}>
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>

      <FlatList
        data={userData.gallery}
        keyExtractor={(item, index) => index.toString()}
        numColumns={3}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.galleryImage} />
        )}
        contentContainerStyle={{ marginTop: 10 }}
      />
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
  },
  profileHeader: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20
  },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 20,
  },
  stats: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontWeight: "bold",
    fontSize: 18,
  },
  statLabel: {
    fontSize: 14,
    color: "gray",
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 5,
  },
  bio: {
    fontSize: 14,
    marginBottom: 10,
  },
  editButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    paddingVertical: 5,
    alignItems: "center",
    marginBottom: 10,
  },
  editText: {
    fontWeight: "bold",
  },
  galleryImage: {
    width: "32%",
    aspectRatio: 1,
    margin: "1%",
    borderRadius: 5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
