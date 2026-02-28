import { StyleSheet, Text, View, ScrollView } from "react-native";
import React from "react";

const RecommendedTopics = () => {
  const recommendedTopic = [
    {
      id: 1,
      title: "Discover",
    },
    {
      id: 2,
      title: "All",
    },
    {
      id: 3,
      title: "New to You",
    },
    {
      id: 4,
      title: "Gaming",
    },
    {
      id: 5,
      title: "Music",
    },
    {
      id: 6,
      title: "Mixes",
    },
    {
      id: 7,
      title: "Live",
    },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.topicContainer}
    >
      {recommendedTopic.map((topics) => (
        <View key={topics.id} style={styles.topics}>
          <Text style={styles.topicTitle} numberOfLines={1}>
            {" "}
            {topics.title}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default RecommendedTopics;

const styles = StyleSheet.create({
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
});
