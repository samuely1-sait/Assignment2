import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const UserFunctions = () => {
  const userFunctions = [
    {
      id: 1,
      title: "Switch account",
    },
    {
      id: 2,
      title: "Google Account",
    },
    {
      id: 3,
      title: "Turn on Incognito",
    },
    {
      id: 4,
      title: "Share Channel",
    },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.functionContainer}
    >
      {userFunctions.map((functions) => (
        <View key={functions.id} style={styles.functions}>
          <Text style={styles.functionTitle} numberOfLines={1}>
            {" "}
            {functions.title}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default UserFunctions;

const styles = StyleSheet.create({
  functionContainer: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 15,
    flexGrow: 0,
  },
  functions: {
    alignItems: "center",
    marginRight: 12,
  },
  functionTitle: {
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
