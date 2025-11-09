import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createDrawerNavigator } from "@react-navigation/drawer";
import React, { lazy } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { useColorScheme, useThemeActions } from "@/hooks/use-color-scheme";

// Lazy load components
const HomeScreen = lazy(() => import("./index"));
const SobreScreen = lazy(() => import("./sobre"));
const AcademiaScreen = lazy(() => import("./academia"));
const ProfissionalScreen = lazy(() => import("./profissional"));
const ProjetosScreen = lazy(() => import("./projetos"));

const Drawer = createDrawerNavigator();

function DrawerContent(props: any) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const menuItems = [
    { label: "Home", icon: "home", route: "index" },
    { label: "Sobre", icon: "information", route: "sobre" },
    { label: "Formação", icon: "school", route: "academia" },
    { label: "Profissional", icon: "briefcase", route: "profissional" },
    { label: "Projetos", icon: "folder-multiple", route: "projetos" },
  ];

  return (
    <View
      style={[
        styles.drawerContainer,
        {
          backgroundColor: isDark ? "#0a0e27" : "#ffffff",
          borderRightColor: isDark ? "#1a1f3a" : "#e5e7eb",
          borderRightWidth: 1,
        },
      ]}
    >
      <View
        style={[
          styles.drawerHeader,
          {
            borderBottomColor: isDark ? "#1a1f3a" : "#e5e7eb",
            backgroundColor: isDark ? "#0a0e27" : "#ffffff",
          },
        ]}
      >
        <View style={styles.drawerHeaderContent}>
          <ThemedText type="title" style={styles.drawerTitle}>
            Menu
          </ThemedText>
        </View>
      </View>

      {menuItems.map((item) => (
        <Pressable
          key={item.route}
          style={styles.drawerItem}
          onPress={() => {
            props.navigation.navigate(item.route);
            props.navigation.closeDrawer();
          }}
        >
          <MaterialCommunityIcons
            name={item.icon as any}
            size={28}
            color="#00d9ff"
            style={styles.drawerIcon}
          />
          <Text
            style={
              (styles.drawerItemText,
              {
                color: isDark ? "#e0e7ff" : "#1f2937",
                fontSize: 18,
                fontWeight: "600",
              })
            }
          >
            {item.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function DrawerLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { toggle } = useThemeActions();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        drawerPosition: "left",
        drawerType: "front",
        headerStyle: {
          backgroundColor: isDark ? "#0a0e27" : "#ffffff",
          borderBottomColor: isDark ? "#1a1f3a" : "#e5e7eb",
          borderBottomWidth: 1,
        },
        headerTintColor: "#00d9ff",
        headerTitleStyle: {
          color: isDark ? "#e0e7ff" : "#1a1a1a",
          fontWeight: "700",
        },
        headerRight: () => (
          <Pressable
            style={({ pressed }) => [
              {
                marginRight: 42,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            onPress={() => toggle()}
          >
            <MaterialCommunityIcons
              name={isDark ? "white-balance-sunny" : "moon-waning-crescent"}
              size={24}
              color="#00d9ff"
            />
          </Pressable>
        ),
        drawerStyle: {
          backgroundColor: isDark ? "#0a0e27" : "#ffffff",
          width: "70%",
        },
        drawerLabelStyle: {
          color: isDark ? "#00d9ff" : "#00d9ff",
        },
        drawerActiveTintColor: "#00d9ff",
        drawerInactiveTintColor: isDark ? "#6b7280" : "#9ca3af",
      }}
      drawerContent={(props) => <DrawerContent {...props} />}
    >
      <Drawer.Screen
        name="index"
        component={HomeScreen}
        options={{
          title: "Chaves Dev",
          drawerLabel: "Home",
        }}
      />
      <Drawer.Screen
        name="sobre"
        component={SobreScreen}
        options={{
          title: "Sobre",
        }}
      />
      <Drawer.Screen
        name="academia"
        component={AcademiaScreen}
        options={{
          title: "Formação",
        }}
      />
      <Drawer.Screen
        name="profissional"
        component={ProfissionalScreen}
        options={{
          title: "Profissional",
        }}
      />
      <Drawer.Screen
        name="projetos"
        component={ProjetosScreen}
        options={{
          title: "Projetos",
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 0,
  },
  drawerHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomColor: "#1a1f3a",
    borderBottomWidth: 1,
    marginBottom: 16,
  },
  drawerHeaderContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  drawerTitle: {
    color: "#00d9ff",
    backgroundColor: "transparent",
    fontSize: 28,
    flex: 1,
    fontWeight: "700",
  },
  themeButton: {
    padding: 8,
  },
  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginHorizontal: 8,
    marginVertical: 8,
    borderRadius: 10,
    width: "auto",
  },
  drawerItemPressed: {
    backgroundColor: "rgba(0, 217, 255, 0.15)",
  },
  drawerIcon: {
    marginRight: 16,
    width: 28,
  },
  drawerItemText: {
    flex: 1,
  },
});
