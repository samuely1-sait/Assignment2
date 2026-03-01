import { ScrollView, StyleSheet, Text, View, Image } from "react-native";

import React from "react";
import SubscriptionPills from "../../../components/SubscriptionPills";
import ShortsList from "@/components/ShortsList";
import MostRelevant from "@/components/VideoScrollView";

const channels = [
  {
    id: "1",
    name: "channel1",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },
  {
    id: "2",
    name: "channel2",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },
  {
    id: "3",
    name: "channel3",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },
  {
    id: "4",
    name: "channel4",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },

  {
    id: "5",
    name: "channel5",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },

  {
    id: "6",
    name: "channel6",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },
  {
    id: "7",
    name: "channel7",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },
  {
    id: "8",
    name: "channel8",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },
  {
    id: "9",
    name: "channel9",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },
  {
    id: "10",
    name: "channel10",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0VykKbAbaa7tNQ143EKaeGO22WXPDSXQLaQ&s",
  },
  {
  id: "11",
  name: "All",
  image: "https://cdn-icons-png.freepik.com/512/6325/6325609.png"
  }
];

const index = () => {
  return (
    <View style={styles.mainContainer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.channelContainer}
      >
        {channels.map((channel) => (
          <View key={channel.id} style={styles.channel}>
            <Image
              source={{ uri: channel.image }}
              style={styles.channelImageSubscription}
            />
            <Text style={styles.channelName} numberOfLines={1}>
              {" "}
              {channel.name}
            </Text>
          </View>
        ))}
      </ScrollView>
      <View>
        <SubscriptionPills />
      </View>
      <ScrollView>
        <ShortsList />
        {/*YouTube Feed*/}
        <View style={styles.videoCard}>
          <Image
            source={{
              uri: "https://img.freepik.com/free-photo/gamer-chair-with-multicolored-neon-lights_52683-99749.jpg",
            }}
            style={styles.videoThumbnail}
          />
          <View style={styles.videoHeader}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/147/147144.png",
              }}
              style={styles.channelImage}
            />
            <View style={styles.videoInfo}>
              <Text style={styles.videoTitle}>Lets Play a Game!</Text>
              <View style={styles.videoMetaRow}>
                <Text style={styles.channelName}>BobJones</Text>
                <Text style={styles.caption}>• 6.2k watching</Text>
              </View>
            </View>
          </View>
        </View>
        <Text style={styles.h1}>Most relevant</Text>
        <MostRelevant/>
      </ScrollView>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 26
  },
  channelContainer: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 15,
    flexGrow: 0,
    height: 100
  },
 channel: {
  alignItems: "center",
  marginRight: 15,
  width: 90
  },
  channelImageSubscription: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#000",
    resizeMode: "cover",
  },
    channelImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 4,
    borderColor: "#eb2e2e",
    resizeMode: "cover",
  },
  channelName: {
    marginTop: 5,
    fontSize: 12,
    textAlign: "center",
    color: "#333",
    width: 65,
    overflow: "hidden",

  },
  topicContainer: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  topics: {
    alignItems: "center",
    marginRight: 12,
  },
  topicTitle: {
    marginTop: 0,
    fontSize: 12,
    textAlign: "center",
    textAlignVertical: "center",
    alignSelf: "center",
    color: "#333",
    overflow: "hidden",
    paddingBottom: 6,
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    lineHeight: 16,
  },
  h1: {
    paddingHorizontal: 28,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 20,
  },
  videoThumbnail: {
    width: "100%",
    height: 300,
  },
  videoCard: {
    marginTop: 10,
  },
  videoHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  videoInfo: {
    flex: 1,
    flexDirection: "column",
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  videoMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  caption: {
    marginTop: 5,
  },
});
