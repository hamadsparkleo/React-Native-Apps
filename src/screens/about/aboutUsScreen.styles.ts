import { StyleSheet } from "react-native";

const cream = "#F5F0E6";
const tealShade = "#0D5E5E";

export const aboutUsScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "teal",
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    gap: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  separator: {
    height: 10,
  },

  title: {
    marginLeft: 10,
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },
  card: {
    backgroundColor: tealShade,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(245, 240, 230, 0.2)",
  },
  sectionTitle: {
    color: cream,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  bodyText: {
    color: cream,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 10,
  },
});
