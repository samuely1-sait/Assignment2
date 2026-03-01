import ShortsList from "@/components/ShortsList";
import RecommendedTopics from "../../components/RecommendedTopics";
import React from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const MainPage = () => {
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/256/1384/1384060.png",
          }}
          style={styles.logo}
        />
        <Text style={styles.headerText}>YouTube</Text>
      </View>

      <View style={{ height: 50 }}>
        <RecommendedTopics />
      </View>
      <ScrollView>
        <ShortsList limit={2} />
        {/*Advertisement*/}
        <View style={styles.adContainer}>
          <Image
            source={{
              uri: "https://img.freepik.com/premium-vector/editable-italic-bold-text-place-your-advertisement-here-template-billboard-banner-flyer-vector_171508-3815.jpg",
            }}
            style={styles.adImage}
          />
        </View>

        {/*YouTube Feed*/}
        <View style={styles.videoCard}>
          <Image
            source={{
              uri: "https://img.freepik.com/free-photo/gullfoss-waterfall-famous-landmark-iceland_335224-578.jpg",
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
              <Text style={styles.videoTitle}>Waterfalls of Reykjavik</Text>
              <View style={styles.videoMetaRow}>
                <Text style={styles.channelName}>IcelandGeography</Text>
                <Text style={styles.caption}>• 9K views • 2 days ago</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default MainPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight,
    backgroundColor: "#fff",
  },
  topicContainer: {
    flexDirection: "row",
    height: 100,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  topics: {
    alignItems: "center",
    marginRight: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#DDD",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  logo: {
    width: 75,
    height: 50,
    borderRadius: 15,
    borderWidth: 2,
    resizeMode: "cover",
    marginRight: 20,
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
    borderWidth: 1,
  },
  shortsContainer: {
    flex: 1,
    alignItems: "flex-start",
    width: "100%",
    height: 75,
  },
  caption: {
    marginTop: 5,
  },
  shortImage: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
    borderRadius: 10,
    borderColor: "#000",
    borderWidth: 1,
  },
  shortContainer: {
    flex: 1,
    justifyContent: "space-between",
    marginLeft: 12,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#DDD",
    paddingBottom: 10,
  },
  h1: {
    paddingHorizontal: 28,
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 20,
  },
  adContainer: {
    alignItems: "center",
    paddingVertical: 10,
  },
  adImage: {
    width: "100%",
    height: 350,
    resizeMode: "cover",
  },
  captionOverlay: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    padding: 8,
    borderRadius: 5,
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
  channelImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    resizeMode: "cover",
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
  channelName: {
    fontWeight: "bold",
    marginRight: 8,
  },
});
