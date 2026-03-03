import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { ChevronLeft, ShieldCheck } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function PrivasiScreen() {
  const router = useRouter();

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" />
      
      <SafeAreaView style={styles.container}>
        {/* HEADER - Lebih Ramping */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => router.back()} 
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Privasi</Text>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* CARD PRIVASI - Lebih Slim */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <ShieldCheck size={20} color="#9ca3af" strokeWidth={1.8} />
              </View>
              <View style={styles.headerTextContainer}>
                <Text style={styles.cardTitle}>Kebijakan Privasi</Text>
                <Text style={styles.cardSubtitle}>Data tetap di perangkat kamu</Text>
              </View>
            </View>

            <View style={styles.contentContainer}>
              <Text style={styles.paragraph}>
                Quran Pesat menyimpan data seperti bookmark, preferensi tajwid, dan pengaturan tampilan hanya di perangkat kamu. Kami tidak mengirimkan data tersebut ke server pihak ketiga.
              </Text>

              <Text style={styles.paragraph}>
                Beberapa fitur membutuhkan koneksi internet (contoh: audio, artikel, tajwid berwarna). Data yang diambil hanya digunakan untuk menampilkan konten yang kamu minta.
              </Text>

              <Text style={styles.paragraph}>
                Jika ada pertanyaan terkait privasi, silakan hubungi tim kami melalui email dukungan.
              </Text>
            </View>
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
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 20,
  },
  backButton: {
    padding: 5,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  scrollContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 18, 
    borderWidth: 1,
    borderColor: '#efefef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 5,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15, 
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  contentContainer: {
    gap: 12, 
  },
  paragraph: {
    fontSize: 13, 
    lineHeight: 19,
    color: '#555',
    textAlign: 'left',
  },
});