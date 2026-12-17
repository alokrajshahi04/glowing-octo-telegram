import { Tabs } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 25,
          left: 20,
          right: 20,
          elevation: 0,
          backgroundColor: 'transparent',
          height: 70,
          borderTopWidth: 0,
        },
        tabBarBackground: () => (
          <View className="absolute inset-0 rounded-full overflow-hidden border border-white/20 bg-black/60">
             <BlurView intensity={30} tint="dark" style={{ flex: 1 }} />
          </View>
        ),
        tabBarActiveTintColor: '#59f20d',
        tabBarInactiveTintColor: 'rgba(255,255,255,0.4)',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dash',
          tabBarIcon: ({ color }) => <MaterialIcons name="grid-view" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: 'Library',
          tabBarIcon: ({ color }) => <MaterialIcons name="fitness-center" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <MaterialIcons name="person" size={28} color={color} />,
        }}
      />
      <Tabs.Screen name="explore" options={{ href: null }} />
    </Tabs>
  );
}
