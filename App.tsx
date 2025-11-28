// App.tsx
import React from "react";
import { Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Import your screens
import { EditProfileScreen } from "./src/screens/EditProfileScreen";
import { DiscoverScreen } from "./src/screens/DiscoverScreen";
import { EventScreen } from "./src/screens/EventScreen";
import { CheckoutScreen } from "./src/screens/CheckoutScreen";
import { SafetyCenterScreen } from "./src/screens/SafetyCenterScreen";
import { ChatScreen } from "./src/screens/ChatScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { backgroundColor: "#0F1115" },
          tabBarActiveTintColor: "#6C8CFF",
          tabBarInactiveTintColor: "#9AA1B4",
          tabBarIcon: ({ color, size }) => {
            let iconName: string = "ellipse";
            if (route.name === "Discover") iconName = "compass";
            else if (route.name === "Events") iconName = "calendar";
            else if (route.name === "Chat") iconName = "chatbubble";
            else if (route.name === "Safety") iconName = "shield-checkmark";
            else if (route.name === "Profile") iconName = "person";
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Discover" component={DiscoverScreen} />
        <Tab.Screen name="Events" component={EventScreen} />
        <Tab.Screen name="Chat" component={ChatScreen} />
        <Tab.Screen name="Safety" component={SafetyCenterScreen} />
        <Tab.Screen name="Profile" component={ProfileStack} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
