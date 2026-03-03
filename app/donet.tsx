import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
  Linking,
  Share, // Tambahkan Share dari react-native
} from 'react-native';
import { ChevronLeft, Share2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { WebView } from 'react-native-webview';

export default function DukungDeveloperScreen() {
  const router = useRouter();

  // Link yang digunakan
  const MILESTONE_URL = "https://saweria.co/widgets/milestone?streamKey=4e2ff41234834784087442c8bae5f46b";
  const LEADERBOARD_URL = "https://saweria.co/widgets/leaderboard?streamKey=4e2ff41234834784087442c8bae5f46b";
  const SAWERIA_PAGE = "https://saweria.co/Oddiknihwak";

  // Fungsi Berbagi (Share)
  const onShare = async () => {
    try {
      const result = await Share.share({
        message: `Yuk dukung pengembangan aplikasi Quran Pesat melalui Saweria: ${SAWERIA_PAGE}`,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleOpenSaweria = () => {
    Linking.openURL(SAWERIA_PAGE);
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
          <Text style={styles.headerTitle}>Dukung Developer</Text>
          {/* Ikon Berbagi sekarang berfungsi */}
          <TouchableOpacity onPress={onShare} style={styles.shareButton}>
            <Share2 size={22} color="#7a8f8f" />
          </TouchableOpacity>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* MILESTONE CARD */}
          <View style={styles.card}>
            <Text style={styles.cardSectionTitle}>Milestone Dukungan</Text>
            <Text style={styles.cardSectionSubtitle}>
              Quran Pesat adalah aplikasi gratis tanpa iklan yang dibuat dengan penuh cinta
            </Text>
            
            <View style={styles.webviewContainer}>
              <WebView 
                source={{ uri: MILESTONE_URL }} 
                style={styles.webview}
                scrollEnabled={false}
                transparent={true}
              />
            </View>
          </View>

          <Text style={styles.sectionLabel}>DUKUNG VIA SAWERIA</Text>

          {/* QR & BUTTON CARD */}
          <View style={styles.card}>
            <Text style={styles.cardSectionTitle}>Scan QR atau buka Saweria</Text>
            <Text style={styles.cardSectionSubtitle}>
              Semua dukungan akan masuk langsung ke halaman Saweria.
            </Text>

            <View style={styles.qrContainer}>
              <Image 
                source={require('../assets/images/qrisku.png')} 
                style={styles.qrImage}
                resizeMode="contain"
              />
            </View>

            <TouchableOpacity 
              style={styles.saweriaButton}
              onPress={handleOpenSaweria}
              activeOpacity={0.8}
            >
              <Text style={styles.saweriaButtonText}>Buka Saweria</Text>
            </TouchableOpacity>
          </View>

          {/* CATATAN TRANSPARANSI */}
          <View style={styles.card}>
            <Text style={styles.cardSectionTitle}>Catatan Development & Transparansi</Text>
            <View style={styles.noteList}>
              <Text style={styles.noteText}>1. Ini dukungan untuk developer, bukan penggalangan donasi lembaga.</Text>
              <Text style={styles.noteText}>2. Penyaluran ke pihak lain sepenuhnya keputusan pribadi developer.</Text>
            </View>
          </View>

          {/* LEADERBOARD CARD */}
          <View style={styles.card}>
            <Text style={styles.cardSectionTitle}>Leaderboard Dukungan</Text>
            <Text style={styles.cardSectionSubtitle}>Terima kasih untuk para pendukung teratas.</Text>
            
            <View style={[styles.webviewContainer, { height: 300 }]}>
              <WebView 
                source={{ uri: LEADERBOARD_URL }} 
                style={styles.webview}
                scrollEnabled={true}
                transparent={true}
              />
            </View>
          </View>

          <View style={styles.footerSpacing} />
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
  backButton: {
    padding: 5,
  },
  shareButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    flex: 1,
    textAlign: 'center',
    marginLeft: -10,
  },
  scrollContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888',
    marginBottom: 10,
    marginLeft: 5,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 18,
    borderWidth: 1,
    borderColor: '#efefef',
    marginBottom: 15,
  },
  cardSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  cardSectionSubtitle: {
    fontSize: 12,
    color: '#888',
    marginBottom: 15,
    lineHeight: 18,
  },
  webviewContainer: {
    height: 180, // Tinggi sudah disesuaikan agar nominal kelihatan
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fdfdfd',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  qrContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    marginBottom: 20,
  },
  qrImage: {
    width: 200,
    height: 200,
  },
  saweriaButton: {
    backgroundColor: '#7a8f8f', 
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saweriaButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
  noteList: {
    gap: 8,
  },
  noteText: {
    fontSize: 13,
    color: '#555',
    lineHeight: 18,
  },
  footerSpacing: {
    height: 40,
  }
});