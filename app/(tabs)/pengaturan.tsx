import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, Switch, Alert, Linking, Share
} from 'react-native';
import { 
  User, Bell, Moon, Languages, Heart, Star, 
  Share2, Mail, Info, ShieldCheck, HelpCircle, ChevronRight, LogIn 
} from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function Pengaturan() {
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState('Sedang');

  // 1. Popup Login (Android Native Alert)
  const showLoginAlert = () => {
    Alert.alert(
      "Masuk Akun",
      "Fitur login akan segera hadir. Dengan login, kamu bisa sync bookmark dan progress bacaan.",
      [{ text: "Oke", onPress: () => {}, style: "default" }]
    );
  };

  // 2. Popup Fitur Masih Develop (Untuk Mode Gelap & Font)
  const showDevelopAlert = (featureName: string) => {
    Alert.alert(
      "Fitur Dalam Pengembangan",
      `Mohon maaf, fitur ${featureName} saat ini masih dalam tahap pengembangan (DEVELOP) dan akan segera tersedia pada update mendatang.`,
      [{ text: "Mengerti", style: "default" }]
    );
  };

  // 3. Popup Tentang (Android Native Alert)
  const showAboutAlert = () => {
    Alert.alert(
      "Tentang Aplikasi",
      "Quran Pesat v1.0.0\n\nAplikasi Al-Quran lengkap dengan jadwal sholat, audio murottal, dan artikel islami.",
      [{ text: "Tutup", style: "cancel" }]
    );
  };

  const onShare = async () => {
    try {
      await Share.share({ message: 'Ayo download aplikasi Quran Pesat, aplikasi Al-Quran lengkap!' });
    } catch (error: any) {
      console.log(error.message);
    }
  };

  const sendEmail = () => {
    Linking.openURL('mailto:support@pesatmuslim.com?subject=Feedback Quran Pesat');
  };

  const MenuRow = ({ icon: Icon, title, subTitle, onPress, isSwitch = false, value = false, onValueChange = () => {} }: any) => (
    <TouchableOpacity 
      style={styles.menuRow} 
      onPress={onPress} 
      disabled={isSwitch && !onPress} // Biar switch tetap bisa diklik kalau ada onPress khusus
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Icon size={22} color="#7a8f8f" />
      </View>
      <View style={styles.textContainer}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={styles.menuTitle}>{title}</Text>
            {/* Tambah badge kecil buat fitur develop biar user gak bingung */}
            {(title === "Mode Gelap" || title === "Ukuran Font Arab") && (
                <View style={styles.miniDevelopBadge}>
                    <Text style={styles.miniDevelopText}>DEV</Text>
                </View>
            )}
        </View>
        {subTitle && <Text style={styles.menuSubTitle}>{subTitle}</Text>}
      </View>
      {isSwitch ? (
        <Switch 
          value={value} 
          // Ketika switch diganti, munculin alert develop
          onValueChange={() => showDevelopAlert(title)} 
          trackColor={{ false: "#fff7e8", true: "#7a8f8f" }}
          thumbColor={value ? "#fff" : "#7a8f8f"}
        />
      ) : (
        <ChevronRight size={20} color="#7a8f8f" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.headerTitle}>Pengaturan</Text>

        {/* SECTION: AKUN */}
        <View style={styles.loginCard}>
          <View style={styles.loginInfo}>
            <View style={styles.avatarPlaceholder}>
              <User size={30} color="#7a8f8f" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.loginName}>Masuk Akun</Text>
              <Text style={styles.loginDesc}>Sync bookmark & progress</Text>
              <View style={styles.developBadge}>
                <Text style={styles.developText}>DEVELOP</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.btnLogin} onPress={showLoginAlert}>
              <LogIn size={18} color="#FFF" />
              <Text style={styles.btnLoginText}>Masuk</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionLabel}>NOTIFIKASI</Text>
        <MenuRow 
          icon={Bell} title="Pengaturan Notifikasi" subTitle="Waktu sholat, ayat harian" 
          onPress={() => router.push('/notif')}
        />

        <Text style={styles.sectionLabel}>TAMPILAN</Text>
        <MenuRow 
          icon={Moon} title="Mode Gelap" subTitle="Tampilan lebih nyaman di malam hari" 
          isSwitch={true} value={isDarkMode} 
        />
        <MenuRow 
          icon={Languages} title="Ukuran Font Arab" subTitle={fontSize} 
          onPress={() => showDevelopAlert("Ukuran Font Arab")}
        />

        <Text style={styles.sectionLabel}>DUKUNGAN</Text>
        <MenuRow 
          icon={Heart} title="Dukung Developer" subTitle="Kontribusi maintenance & fitur baru" 
          onPress={() => router.push('/donet')}
        />
        <MenuRow 
          icon={Star} title="Beri Rating" subTitle="Bantu kami dengan memberikan rating" 
          onPress={() => Linking.openURL('https://play.google.com/store')}
        />
        <MenuRow 
          icon={Share2} title="Bagikan Aplikasi" subTitle="Ajak teman menggunakan aplikasi ini" 
          onPress={onShare}
        />
        <MenuRow icon={Mail} title="Kirim Feedback" onPress={sendEmail} />

        <Text style={styles.sectionLabel}>TENTANG</Text>
        <MenuRow icon={Info} title="Tentang Aplikasi" subTitle="Versi 1.0.0" onPress={showAboutAlert} />
        <MenuRow icon={ShieldCheck} title="Kebijakan Privasi" onPress={() => router.push('/privasi')} />
        <MenuRow icon={HelpCircle} title="Bantuan & FAQ" onPress={() => router.push('/bantuan')} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Quran Pesat v1.0.0</Text>
          <Text style={styles.footerSubText}>Made with ❤️ for Muslims</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff7e8' },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#333', paddingHorizontal: 20, paddingTop: 40, paddingBottom: 10 },
  sectionLabel: { fontSize: 13, fontWeight: '800', color: '#7a8f8f', paddingHorizontal: 20, marginTop: 25, marginBottom: 10, textTransform: 'uppercase' },
  loginCard: { backgroundColor: '#D7D5CA', marginHorizontal: 20, borderRadius: 15, padding: 15, borderWidth: 1, borderColor: '#7a8f8f' },
  loginInfo: { flexDirection: 'row', alignItems: 'center' },
  avatarPlaceholder: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#fff7e8', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  loginName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  loginDesc: { fontSize: 12, color: '#7a8f8f' },
  developBadge: { backgroundColor: '#fff7e8', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, marginTop: 4, borderWidth: 1, borderColor: '#7a8f8f' },
  developText: { fontSize: 10, color: '#d68936', fontWeight: '800' },
  // Badge kecil di menu row
  miniDevelopBadge: { backgroundColor: '#fff', paddingHorizontal: 5, paddingVertical: 1, borderRadius: 4, marginLeft: 8, borderWidth: 0.5, borderColor: '#d68936' },
  miniDevelopText: { fontSize: 8, color: '#d68936', fontWeight: 'bold' },
  btnLogin: { backgroundColor: '#7a8f8f', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 10, borderRadius: 10 },
  btnLoginText: { color: '#FFF', fontWeight: 'bold', marginLeft: 5 },
  menuRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#D7D5CA', marginHorizontal: 20, marginBottom: 1, paddingVertical: 15, paddingHorizontal: 15, borderRadius: 15, borderWidth: 1, borderColor: '#7a8f8f' },
  iconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff7e8', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  textContainer: { flex: 1 },
  menuTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  menuSubTitle: { fontSize: 12, color: '#7a8f8f', marginTop: 2 },
  footer: { alignItems: 'center', marginVertical: 40, marginBottom: 100 },
  footerText: { fontSize: 13, color: '#7a8f8f', fontWeight: '600' },
  footerSubText: { fontSize: 11, color: '#7a8f8f', marginTop: 2 },
});