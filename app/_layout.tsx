import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="detailquran" options={{ headerShown: false }} />
        <Stack.Screen name="bookmark" options={{ headerShown: false }} />
        <Stack.Screen name="pengaturanalquran" options={{ headerShown: false }} />
        <Stack.Screen name="doa" options={{ headerShown: false }} />
        <Stack.Screen name="doadetail" options={{ headerShown: false }} />
        <Stack.Screen name="dzikir" options={{ headerShown: false }} />
        <Stack.Screen name="bookmarkdzikir" options={{ headerShown: false }} />
        <Stack.Screen name="hadist" options={{ headerShown: false }} />
        <Stack.Screen name="detailhadist" options={{ headerShown: false }} />
        <Stack.Screen name="bookmarkhadist" options={{ headerShown: false }} />
        <Stack.Screen name="notif" options={{ headerShown: false }} />
        <Stack.Screen name="donet" options={{ headerShown: false }} />
        <Stack.Screen name="privasi" options={{ headerShown: false }} />
        <Stack.Screen name="bantuan" options={{ headerShown: false }} />
        <Stack.Screen name="asmaulhusna" options={{ headerShown: false }} />
        <Stack.Screen name="lainnya" options={{ headerShown: false }} />
        <Stack.Screen name="kiblat" options={{ headerShown: false }} />
        <Stack.Screen name="kalenderhij" options={{ headerShown: false }} />
        <Stack.Screen name="zakatkal" options={{ headerShown: false }} />
        <Stack.Screen name="kajianon" options={{ headerShown: false }} />
        <Stack.Screen name="qibla" options={{ headerShown: false }} />
        <Stack.Screen name="searchall" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
