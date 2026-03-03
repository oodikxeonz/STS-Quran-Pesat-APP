import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Linking,
} from 'react-native';
import { ChevronLeft, PlayCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function KajianOnlineScreen() {
  const router = useRouter();

  // Fungsi navigasi otomatis
  const openYouTubeKajian = () => {
    const url = 'https://www.youtube.com/results?search_query=kajian+islam';
    Linking.openURL(url);
  };

  const openSpotifyKajian = () => {
    const url = 'https://open.spotify.com/search/kajian%20islam';
    Linking.openURL(url);
  };

  const openArtikelKajian = () => {
    const url = 'https://muslim.or.id/';
    Linking.openURL(url);
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" />
      
      <SafeAreaView style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Kajian Online</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            {/* CARD HEADER */}
            <View style={styles.cardHeader}>
              <View style={styles.iconCircle}>
                <PlayCircle size={22} color="#9ca3af" />
              </View>
              <View>
                <Text style={styles.cardTitleText}>Pilih Sumber Kajian</Text>
                <Text style={styles.cardSubtitleText}>Semua link dibuka di browser internal.</Text>
              </View>
            </View>

            {/* OPSI KAJIAN */}
            <View style={styles.optionsContainer}>
              <TouchableOpacity 
                style={styles.optionButton} 
                onPress={openYouTubeKajian}
                activeOpacity={0.7}
              >
                <Text style={styles.optionTitle}>Kajian di YouTube</Text>
                <Text style={styles.optionSubtitle}>Cari kajian terbaru dari berbagai ustadz</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.optionButton} 
                onPress={openSpotifyKajian}
                activeOpacity={0.7}
              >
                <Text style={styles.optionTitle}>Podcast Islami</Text>
                <Text style={styles.optionSubtitle}>Dengarkan kajian audio kapan saja</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.optionButton} 
                onPress={openArtikelKajian}
                activeOpacity={0.7}
              >
                <Text style={styles.optionTitle}>Artikel Kajian</Text>
                <Text style={styles.optionSubtitle}>Bacaan kajian dari situs Islami</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.footerInfo}>
              Ingin tambah sumber kajian favorit? Hubungi admin untuk update.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f9f6ee',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 25,
  },
  backButton: { padding: 5 },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  scrollContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#efefef',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20, // Bulat sempurna sesuai gambar
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#f1f1f1',
  },
  cardTitleText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  cardSubtitleText: {
    fontSize: 12,
    color: '#888',
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: '#f6f3e9', 
    padding: 15,
    borderRadius: 12,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  optionSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  footerInfo: {
    fontSize: 12,
    color: '#888',
    textAlign: 'left',
    lineHeight: 18,
  },
});