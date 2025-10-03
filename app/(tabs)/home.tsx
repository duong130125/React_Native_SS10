import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter, useNavigation } from "expo-router";
import { DrawerNavigationProp } from "@react-navigation/drawer";

export default function HomeScreen() {
  const router = useRouter();
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>🏠 Đây là màn hình Trang chủ</Text>

      <Button title="Đi tới Chi tiết" onPress={() => router.push("/details")} />

      <View style={{ marginTop: 20 }}>
        <Button title="Mở menu ẩn" onPress={() => navigation.openDrawer()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  text: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
});
