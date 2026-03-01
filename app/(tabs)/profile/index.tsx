import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import VideoScrollView from "@/components/VideoScrollView";
import UserFunctions from "@/components/UserFunctions";

const index = () => {
  return (
    <View style={styles.container}>
      <UserFunctions />
      <Text style={styles.h1}>History</Text>
      <VideoScrollView showViews={false} />
      <Text style={styles.h1}>Playlists</Text>
      <VideoScrollView showViews={false} showChannel={false}/>
      <Pressable>
        <Text>Your Videos</Text>
        <Text>Movies & TV</Text>
        <Text>Badges</Text>
        <Text>Get YouTube Premium</Text>
      </Pressable>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 26,
  },
  h1: {
    paddingHorizontal: 28,
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 20,
  },
});
