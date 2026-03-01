import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import React from "react";

const VideoScrollView = ({showViews = true, showChannel = true}) => {
  const videos = [
    {
      id: "1",
      videoThumbnail:
        "https://img.freepik.com/free-photo/eastern-orthodox-crosses-gold-domes-cupolas-against-blue-sky-with-clouds-orthodox-church_639032-676.jpg",
      title: "Visit Czestochowa!",
      channel: "DiscoverPoland",
      views: "12K views",
    },
    {
      id: "2",
      videoThumbnail:
        "https://img.freepik.com/free-photo/building-with-columns_1160-803.jpg",
      title: "Visit Berlin!",
      channel: "DiscoveryGermany",
      views: "23K views",
    },
    {
      id: "3",
      videoThumbnail:
        "https://img.freepik.com/free-photo/big-data-cybier-security-database-abstract-concept_1194-638913.jpg",
      title: "What is PostgresQL?",
      channel: "CodingHelp",
      views: "11K views",
    },
    {
      id: "4",
      videoThumbnail:
        "https://img.freepik.com/free-photo/horizontal-shot-two-sitting-cats-blurred-background_181624-56173.jpg",
      title: "Funny Cat Video",
      channel: "KittyFun",
      views: "87K views",
    },
    {
      id: "5",
      videoThumbnail:
        "https://img.freepik.com/free-photo/carbonara_74190-260.jpg",
      title: "How to make Carbonara",
      channel: "YourLocalItalian",
      views: "33K views",
    },
    {
      id: "6",
      videoThumbnail:
        "https://img.freepik.com/free-photo/man-with-magnifying-glass-with-risograph-effect-remixed-media_53876-126906.jpg",
      title: "Why is Physics Important?",
      channel: "PhysicsTeach",
      views: "2K views",
    },
  ];

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {videos.map((item) => (
          <View key={item.id} style={styles.videoCardItem}>
            <Image
              source={{ uri: item.videoThumbnail }}
              style={styles.videoImage}
              resizeMode="cover"
            />
            <View style={styles.detailsContainer}>
              <Text style={styles.videoTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.videoMeta} numberOfLines={1}>
                {showChannel ? `${item.channel}` : ""} {showViews ? `• ${item.views}` : ""}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default VideoScrollView;

const styles = StyleSheet.create({
  h1: {
    paddingHorizontal: 15,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 10,
  },
  scrollContainer: {
    paddingLeft: 15,
    paddingBottom: 10,
  },
  videoContainer: {
    width: 300,
    height: 200,
    marginRight: 12,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  videoImage: {
    width: "100%",
    height: 150,
    borderRadius: 12,
    backgroundColor: "#eee",
  },
  textContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  viewsText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "500",
    marginTop: 2,
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  videoTitle: {
    color: "#000",
    fontSize: 14,
    fontWeight: "bold",
    lineHeight: 18,
  },
  videoMeta: {
    fontSize: 12,
    color: "#606060",
    marginTop: 2,
  },
  videoCard: {
    width: 260,
    marginRight: 15,
  },
  detailsContainer: {
    marginTop: 8,
    paddingHorizontal: 2,
  },
  videoCardItem: {
    width: 260,
    marginRight: 15,
  },

});
