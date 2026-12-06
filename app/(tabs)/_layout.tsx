import { Tabs } from "expo-router";
import { Platform, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { HapticTab } from "@/components/haptic-tab";
import { useColors } from "@/hooks/use-colors";

const iconByRoute: Record<string, React.ComponentProps<typeof MaterialCommunityIcons>["name"]> = {
  index: "view-dashboard-outline",
  workspaces: "cube-outline",
  sources: "source-repository",
  settings: "tune-variant",
};
const labelByRoute: Record<string, string> = { index: "LAB", workspaces: "WORKSPACES", sources: "SOURCES", settings: "SETTINGS" };

export default function TabLayout() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === "web" ? 12 : Math.max(insets.bottom, 8);
  return <Tabs screenOptions={({ route }) => ({
    headerShown: false,
    tabBarButton: HapticTab,
    tabBarActiveTintColor: "#F5D64F",
    tabBarInactiveTintColor: "#999999",
    tabBarStyle: { paddingTop: 7, paddingBottom: bottomPadding, height: 57 + bottomPadding, backgroundColor: "#151914", borderTopColor: "#393939", borderTopWidth: StyleSheet.hairlineWidth },
    tabBarLabel: ({ focused }) => <Text style={{ fontSize: 8, fontWeight: focused ? "900" : "700", letterSpacing: 0.6, color: focused ? "#F5D64F" : "#999999", marginTop: 2 }}>{labelByRoute[route.name]}</Text>,
    tabBarIcon: ({ focused }) => <View style={{ width: 30, alignItems: "center" }}><MaterialCommunityIcons name={iconByRoute[route.name]} size={20} color={focused ? "#F5D64F" : colors.muted} /></View>,
  })}>
    <Tabs.Screen name="index" options={{ title: "Lab" }} />
    <Tabs.Screen name="workspaces" options={{ title: "Workspaces" }} />
    <Tabs.Screen name="sources" options={{ title: "Sources" }} />
    <Tabs.Screen name="settings" options={{ title: "Settings" }} />
  </Tabs>;
}
