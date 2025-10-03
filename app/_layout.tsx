import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="(tabs)"
          options={{ drawerLabel: "Trang chính", title: "Trang chủ" }}
        />

        <Drawer.Screen
          name="notifications"
          options={{ drawerLabel: "Thông báo", title: "Thông báo" }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
