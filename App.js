import React from "react";
import Home from "./src/Telas/Home";
import Sobre from "./src/Telas/Sobre";
import Contato from "./src/Telas/Contato";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Home") iconName = "home";
          else if (route.name === "Sobre") iconName = "information-circle";
          else if (route.name === "Contato") iconName = "call";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#1565C0",
        tabBarInactiveTintColor: "#888",
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Sobre" component={Sobre} />
      <Tab.Screen name="Contato" component={Contato} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Início"
        screenOptions={{
          headerStyle: { backgroundColor: "#1565C0" },
          headerTintColor: "#fff",
          drawerActiveTintColor: "#1565C0",
        }}
      >
        <Drawer.Screen
          name="Início"
          component={TabsNavigator}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="apps" size={size} color={color} />
            ),
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}