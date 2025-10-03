import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function DetailsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đây là màn hình Details</Text>
      <Button title="Go Back" onPress={() => router.back()} />
      <Text style={styles.desc}>Giao diện trang chi tiết</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, marginBottom: 10, fontWeight: "bold" },
  desc: { marginTop: 20, fontSize: 16 },
});
