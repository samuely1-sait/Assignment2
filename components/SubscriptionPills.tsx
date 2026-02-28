import { StyleSheet, Text, View, ScrollView } from "react-native";
import React from "react";

const SubscriptionPills = () => {
  const subscriptionPill = [
    {
      id: 1,
      title: "All",
    },
    {
      id: 2,
      title: "Today",
    },
    {
      id: 3,
      title: "Videos",
    },
    {
      id: 4,
      title: "Shorts",
    },
    {
      id: 5,
      title: "Live",
    },
    {
      id: 6,
      title: "Podcasts",
    },
    {
      id: 7,
      title: "Posts",
    },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.typeContainer}
    >
      {subscriptionPill.map((type) => (
        <View key={type.id} style={styles.types}>
          <Text style={styles.typesTitle} numberOfLines={1}>
            {" "}
            {type.title}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default SubscriptionPills;

const styles = StyleSheet.create({
  typeContainer: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  types: {
    alignItems: "center",
    marginRight: 12,
  },
  typesTitle: {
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
