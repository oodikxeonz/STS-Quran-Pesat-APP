import { Tabs } from 'expo-router';
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { House, Book, Newspaper, Settings, Sparkles } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function TabLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff7e8' }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#5f7171', // Warna teks aktif lebih gelap
          tabBarInactiveTintColor: '#9fb1b1',
          tabBarLabelStyle: styles.tabLabel,
          tabBarStyle: styles.tabBarContainer, // Container transparan
        }}>
        
        <Tabs.Screen
          name="index"
          options={{
            title: 'Beranda',
            tabBarIcon: ({ color }) => <House size={24} color={color} />,
            tabBarItemStyle: [styles.mainTabItem, styles.leftRounded],
          }}
        />

        <Tabs.Screen
          name="alquran"
          options={{
            title: 'Al-Quran',
            tabBarIcon: ({ color }) => <Book size={24} color={color} />,
            tabBarItemStyle: styles.mainTabItem,
          }}
        />

        <Tabs.Screen
          name="artikel"
          options={{
            title: 'Artikel',
            tabBarIcon: ({ color }) => <Newspaper size={24} color={color} />,
            tabBarItemStyle: styles.mainTabItem,
          }}
        />

        <Tabs.Screen
          name="pengaturan"
          options={{
            title: 'Pengaturan',
            tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
            tabBarItemStyle: [styles.mainTabItem, styles.rightRounded],
          }}
        />

        <Tabs.Screen
          name="ai"
          options={{
            title: 'AI',
            tabBarIcon: ({ color }) => <Sparkles size={24} color={color} />,
            tabBarItemStyle: styles.aiTabItem,
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    height: 15,
    width: width - 1,
    backgroundColor: 'transparent', // Kunci agar terlihat terpisah
    borderTopWidth: 0,
    elevation: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: -1,
    paddingBottom: 10,
  },
  // Blok Utama (4 Menu)
  mainTabItem: {
    backgroundColor: '#f8f4e9',
    height: 60,
    marginVertical: 0,
    // Menghilangkan gap antar item di blok yang sama
    marginHorizontal: 0, 
  },
  leftRounded: {
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
  },
  rightRounded: {
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  },
  // Blok AI (Terpisah)
  aiTabItem: {
    backgroundColor: '#f8f4e9',
    height: 60,
    borderRadius: 15,
    marginLeft: 15, // Celah pemisah sesuai gambar
    maxWidth: width * 0.2, // Memastikan bentuknya lebih oval/bulat
  },
});