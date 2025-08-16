import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar,
} from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { dummyPosts } from "../../Constant/DummyData";
import { COLORS } from "../../Constant/Colors";

const HomeScreen = () => {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.postHeader}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <Text style={styles.username}>{item.username}</Text>
      </View>

      <Image source={{ uri: item.image }} style={styles.postImage} />

      <View style={styles.actions}>
        <TouchableOpacity>
          <Ionicons name="heart-outline" size={24} color="black" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="chatbubble-outline" size={24} color="black" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="paper-plane-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <Text style={styles.likes}>{item.likes}</Text>
      <Text style={styles.caption}>
        <Text style={styles.username}>{item.username} </Text>
        {item.caption}
      </Text>

      <Text style={styles.comments}>View all {item.comments} comments</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={"dark-content"} />
      <View style={styles.header}>
        <Text style={styles.logo}>FEIGN</Text>
        <Ionicons name="paper-plane-outline" size={24} color={COLORS.secondary} />
      </View>
      <FlatList
        data={dummyPosts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
};
export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primer,
    paddingTop: StatusBar.currentHeight || 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ccc",
  },
  logo: {
    fontWeight: "bold",
    fontSize: 25,
    color: COLORS.secondary
  },
  card: {
    marginBottom: 20,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  username: {
    fontWeight: "bold",
  },
  postImage: { width: "100%", height: 300 },
  actions: {
    flexDirection: "row",
    gap: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  likes: {
    fontWeight: "bold",
    marginHorizontal: 10,
  },
  caption: {
    marginHorizontal: 10,
  },
  comments: {
    color: "gray",
    marginHorizontal: 10,
  },
});
