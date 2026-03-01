import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import React from "react";

const ShortsList = ({limit = 6}) => {
  const shorts = [
    {
      id: "1",
      shortThumbnail:
        "https://img.freepik.com/free-vector/colourful-abstract-shapes_78370-1451.jpg",
      caption: "Learn about Shapes!",
      views: "6K views",
    },
    {
      id: "2",
      shortThumbnail:
        "https://img.freepik.com/free-vector/abstract-technology-sql-illustration_23-2149237079.jpg",
      caption: "Learn about SQL!",
      views: "2.5K views",
    },
    {
      id: "3",
      shortThumbnail:
        "https://img.freepik.com/free-vector/brick-game-vector-template-mobile-app-play-computer-digital-retro-technology-illustration_1284-42796.jpg",
      caption: "Learn about Tetris!",
      views: "66K views",
    },
    {
      id: "4",
      shortThumbnail:
        "https://img.freepik.com/free-vector/web-development-programmer-engineering-coding-website-augmented-reality-interface-screens-developer-project-engineer-programming-software-application-design-cartoon-illustration_107791-3863.jpg",
      caption: "Learn about Web Dev",
      views: "12K views",
    },
    {
      id: "5",
      shortThumbnail:
        "https://img.freepik.com/free-photo/solar-system-planet-collage_23-2150188968.jpg",
      caption: "Learn about Jupiter!",
      views: "1K views",
    },
    {
      id: "6",
      shortThumbnail:
        "https://img.freepik.com/free-photo/portrait-beautiful-purebred-pussycat-with-shorthair-orange-collar-neck-sitting-floor-reacting-camera-flash-scared-looking-light-indoor_8353-12551.jpg",
      caption: "Learn about Cats!",
      views: "16M views",
    },
  ];

  const displayedShorts = shorts.slice(0, limit);

  return (
    <View>
      <Text style={styles.h1}>Shorts</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {displayedShorts.map((item) => (
          <View key={item.id} style={styles.shortContainer}>
            <Image
              source={{ uri: item.shortThumbnail }}
              style={styles.shortImage}
              resizeMode="cover"
            />
            {/* Container for the text overlay to stack caption and views */}
            <View style={styles.textContainer}>
              <Text style={styles.captionOverlay} numberOfLines={2}>
                {item.caption}
              </Text>
              <Text style={styles.viewsText}>{item.views}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default ShortsList;

const styles = StyleSheet.create({
  h1: {
    paddingHorizontal: 15,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 10,
  },
  scrollContainer: {
    paddingLeft: 15
  },
  shortContainer: {
    width: 150,
    height: 250,
    marginRight: 12,
    borderRadius: 15,
    overflow: "hidden", 
  },
  shortImage: {
    width: "100%",
    height: "100%",
    borderRadius: 15,
    borderWidth: 1,
  },
captionOverlay: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "bold",
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  textContainer: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
  },
  viewsText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "500",
    marginTop: 2, // Space between caption and views
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
});
