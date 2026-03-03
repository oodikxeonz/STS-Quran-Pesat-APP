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
import { ChevronLeft, HelpCircle, Mail } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function BantuanScreen() {
  const router = useRouter();

  const handleEmailSupport = () => {
    Linking.openURL('mailto:support@pesatmuslim.com?subject=Bantuan Quran Pesat');
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" />
      
      <SafeAreaView style={styles.container}>
        {/* HEADER - Lebih Rapat */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bantuan & FAQ</Text>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* FAQ CARD - Padding diperkecil agar tidak chunky */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <HelpCircle size={20} color="#9ca3af" />
              </View>
              <View style={styles.headerTextContainer}>
                <Text style={styles.cardTitleText}>Pertanyaan Umum</Text>
                <Text style={styles.cardSubtitle}>Temukan jawaban cepat di bawah ini</Text>
              </View>
            </View>

            <View style={styles.faqList}>
              <View style={styles.faqItem}>
                <Text style={styles.faqQuestion}>Kenapa jadwal sholat tidak muncul?</Text>
                <Text style={styles.faqAnswer}>
                  Pastikan lokasi sudah diizinkan dan pilih provinsi serta kab/kota di pengaturan.
                </Text>
              </View>

              <View style={styles.faqItem}>
                <Text style={styles.faqQuestion}>Tajwid berwarna tidak tampil?</Text>
                <Text style={styles.faqAnswer}>
                  Aktifkan Warna Tajwid di pengaturan Al-Qur'an dan pastikan perangkat online untuk unduh data pertama kali.
                </Text>
              </View>

              <View style={styles.faqItem}>
                <Text style={styles.faqQuestion}>Audio tidak heard?</Text>
                <Text style={styles.faqAnswer}>
                  Pastikan volume perangkat aktif dan koneksi internet stabil untuk streaming audio.
                </Text>
              </View>

              <View style={styles.faqItem}>
                <Text style={styles.faqQuestion}>Kenapa font Arab berbeda?</Text>
                <Text style={styles.faqAnswer}>
                  Kamu bisa mengatur ukuran font Arab di Pengaturan {'>'} Tampilan.
                </Text>
              </View>
            </View>
          </View>

          {/* CONTACT SUPPORT CARD - Lebih ramping */}
          <View style={styles.supportCard}>
            <Text style={styles.supportTitle}>Masih butuh bantuan?</Text>
            <Text style={styles.supportSubtitle}>Hubungi kami lewat email untuk pertanyaan atau saran.</Text>
            
            <TouchableOpacity 
              style={styles.emailButton}
              onPress={handleEmailSupport}
              activeOpacity={0.8}
            >
              <Mail size={18} color="#fff" style={styles.mailIcon} />
              <Text style={styles.emailButtonText}>Kirim Email</Text>
            </TouchableOpacity>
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
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 20,
  },
  backButton: {
    padding: 5,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 20, // Diperkecil sedikit agar lebih clean
    fontWeight: '700',
    color: '#333',
  },
  scrollContent: {
    paddingHorizontal: 15, // Padding luar dipersempit
    paddingTop: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15, // Radius lebih tajam sedikit
    padding: 18, // Padding dalam jauh lebih ramping
    borderWidth: 1,
    borderColor: '#efefef',
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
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
  cardTitleText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#888',
    marginTop: 1,
  },
  faqList: {
    gap: 15, // Jarak antar FAQ diperkecil
  },
  faqItem: {
    marginBottom: 2,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  faqAnswer: {
    fontSize: 13,
    lineHeight: 18,
    color: '#555',
  },
  supportCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 18,
    borderWidth: 1,
    borderColor: '#efefef',
  },
  supportTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  supportSubtitle: {
    fontSize: 13,
    color: '#888',
    marginBottom: 15,
  },
  emailButton: {
    backgroundColor: '#7a8f8f', 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 48, // Tinggi tombol dikurangi agar tidak terlalu bulky
    borderRadius: 12,
  },
  mailIcon: {
    marginRight: 8,
  },
  emailButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  footerSpacing: {
    height: 30,
  }
});