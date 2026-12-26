import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { SessionProvider } from '@/lib/session';
import { colors } from '@/lib/theme';

export default function RootLayout() {
  return (
    <SessionProvider>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          headerStyle: { backgroundColor: colors.sunken },
          headerTintColor: colors.heading,
          headerShadowVisible: false,
          sceneStyle: { backgroundColor: colors.background },
          tabBarStyle: { backgroundColor: colors.sunken, borderTopColor: colors.highlight },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.muted,
          tabBarIconStyle: { height: 26 },
          tabBarLabelStyle: { fontSize: 11, lineHeight: 14 },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Inicio',
            tabBarIcon: ({ focused, size }) => <Ionicons name="trophy" color={focused ? colors.primary : colors.muted} size={size} />,
          }}
        />
        <Tabs.Screen
          name="perfil"
          options={{
            title: 'Perfil',
            tabBarIcon: ({ focused, size }) => <Ionicons name="person" color={focused ? colors.primary : colors.muted} size={size} />,
          }}
        />
      </Tabs>
    </SessionProvider>
  );
}
