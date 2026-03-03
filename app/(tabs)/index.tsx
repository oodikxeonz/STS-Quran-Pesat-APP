import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ImageBackground,
  StatusBar,
  Image
} from 'react-native';
import { 
  Bell, 
  Search, 
  BookOpen, 
  MessageCircle, 
  Heart, 
  FileText, 
  Compass, 
  Coins, 
  Book, 
  LayoutGrid,
  Share2,
  Plus,
  Moon,
  Sunrise,
  Sunset,
  CloudSun,
  SunMedium
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

// IMPORT MOMENT DAN MOMENT-HIJRI
import moment from 'moment-hijri';
// Setup locale ke Indonesia biar nama bulannya ramah di telinga
import 'moment/locale/id'; 

const { width } = Dimensions.get('window');

// FUNGSI TANGGAL HIJRIAH MENGGUNAKAN MOMENT-HIJRI
const getHijriDate = () => {
  try {
    // iDate: Hari, iMonth: Nama Bulan Hijriah, iYear: Tahun Hijriah
    // Format 'iDD iMMMM iYYYY' bakal ngeluarin: 14 Ramadan 1447
    return moment().format('iDD iMMMM iYYYY') + ' H';
  } catch (e) {
    return "14 Ramadan 1447 H"; // Fallback aman
  }
};

const DUMMY_DOA = [
  { id: '1', name: 'Ahmad Fauzi', time: '2 jam yang lalu', title: 'Doa untuk Kesembuhan Ibu', desc: 'Mohon doanya agar ibu saya diberikan kesembuhan total dan bisa berkumpul kembali bersama keluarga di rumah.', aamiinCount: 875 },
  { id: '2', name: 'Fatima Zahra', time: '5 jam yang lalu', title: 'Doa Kelancaran Ujian', desc: 'Mohon doanya untuk adik saya yang akan ujian nasioal. Semoga diberikan kemudahan dan kelulusan 📚', aamiinCount: 124 },
  { id: '3', name: 'Faiz Nabil Akram', time: '50 tahun yang lalu', title: 'Doa Kelancaran Usaha', desc: 'Semoga usaha dagang di bulan Ramadan ini berkah, lancar, dan bisa membantu lebih banyak orang lagi 🙏', aamiinCount: 1050 },
  { id: '4', name: 'Aisyah Putri', time: '2 hari yang lalu', title: 'Doa Keselamaatan Perjalanan', desc: 'Mohon doanya untuk perjalanan keluarga kami yang sedang perjalanan jauh. Semooga selamat sampai tujuan 🚗', aamiinCount: 92 }
];

const PRAYER_SCHEDULE = [
  { id: 'subuh', label: 'Subuh', time: '04:43', IconComp: Sunrise },
  { id: 'dzuhur', label: 'Dzuhur', time: '12:08', IconComp: CloudSun },
  { id: 'ashar', label: 'Ashar', time: '15:11', IconComp: SunMedium },
  { id: 'maghrib', label: 'Maghrib', time: '18:14', IconComp: Sunset },
  { id: 'isya', label: 'Isya', time: '19:24', IconComp: Moon },
];

export default function Home() {
  const router = useRouter();
  const [currentTime, setCurrentTime] = useState('');
  const [countdown, setCountdown] = useState('');
  const [nextPrayer, setNextPrayer] = useState(PRAYER_SCHEDULE[1]);
  const [islamicDate, setIslamicDate] = useState(getHijriDate());

  useEffect(() => {
    const updateTimeLogic = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${h}.${m}`);

      // Update tanggal hijriah tiap ganti hari (jam 12 malam)
      if (h === '00' && m === '00') setIslamicDate(getHijriDate());

      const nowSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
      
      let foundNext = PRAYER_SCHEDULE.find(p => {
        const [ph, pm] = p.time.split(':').map(Number);
        return (ph * 3600 + pm * 60) > nowSeconds;
      }) || PRAYER_SCHEDULE[0];

      setNextPrayer(foundNext);

      const [nh, nm] = foundNext.time.split(':').map(Number);
      let targetSeconds = nh * 3600 + nm * 60;
      if (targetSeconds <= nowSeconds) targetSeconds += 86400;

      const diff = targetSeconds - nowSeconds;
      const hours = Math.floor(diff / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;

      setCountdown(
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      );
    };

    const timer = setInterval(updateTimeLogic, 1000);
    updateTimeLogic();
    return () => clearInterval(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        
        {/* HEADER */}
        <View style={styles.headerContainer}>
          <ImageBackground 
            source={require('../../assets/images/element.png')} 
            style={styles.headerBg}
            resizeMode="cover"
          >
            <LinearGradient colors={['rgba(0,0,0,0.3)', 'rgba(50, 70, 70, 0.8)']} style={styles.gradient}>
              <View style={styles.topRow}>
                <View>
                  <Text style={styles.dateText}>{islamicDate}</Text>
                  <Text style={styles.locationText}>Kecamatan Bogor Barat, Indonesia</Text>
                </View>
                <TouchableOpacity onPress={() => router.push('/notif')}><Bell color="white" size={24} /></TouchableOpacity>
              </View>

              <View style={styles.timeContainer}>
                <Text style={styles.mainTime}>{currentTime}</Text>
                <Text style={styles.countdownText}>{nextPrayer.label} dalam {countdown}</Text>
              </View>

              <View style={styles.prayerTimesRow}>
                {PRAYER_SCHEDULE.map((p) => (
                  <PrayerTime 
                    key={p.id}
                    label={p.label} 
                    time={p.time} 
                    active={nextPrayer.id === p.id}
                    icon={<p.IconComp size={16} color="white" />}
                  />
                ))}
              </View>
            </LinearGradient>
          </ImageBackground>
        </View>

        {/* SEARCH & MENU TETAP SAMA */}
        <TouchableOpacity style={styles.searchSection} onPress={() => router.push('/searchall')}>
          <View style={styles.searchBar}>
            <Text style={styles.searchInput}>Cari surat, doa, artikel...</Text>
            <Search color="#7a8f8f" size={22} />
          </View>
        </TouchableOpacity>

        <View style={styles.menuGrid}>
          <MenuItem icon={<BookOpen color="#7a8f8f" size={24} />} label="Al-Quran" onPress={() => router.push('/alquran')} />
          <MenuItem icon={<MessageCircle color="#7a8f8f" size={24} />} label="Doa Harian" onPress={() => router.push('/doa')} />
          <MenuItem icon={<Heart color="#7a8f8f" size={24} />} label="Dzikir" onPress={() => router.push('/dzikir')} />
          <MenuItem icon={<FileText color="#7a8f8f" size={24} />} label="Hadits" onPress={() => router.push('/hadist')} />
          <MenuItem icon={<Compass color="#7a8f8f" size={24} />} label="Arah Kiblat" onPress={() => router.push('/kiblat')} />
          <MenuItem icon={<Coins color="#7a8f8f" size={24} />} label="Donasi" onPress={() => router.push('/donet')} />
          <MenuItem icon={<Book color="#7a8f8f" size={24} />} label="Asmaul Husna" onPress={() => router.push('/asmaulhusna')} />
          <MenuItem icon={<LayoutGrid color="#7a8f8f" size={24} />} label="Lainnya" onPress={() => router.push('/lainnya')} />
        </View>

        <View style={styles.bannerContainer}>
          <View style={styles.banner}>
            <View style={styles.moonIconWrapper}>
              <Moon color="#FFD700" fill="#FFD700" size={24} />
            </View>
            <View style={styles.bannerContent}>
               <Text style={styles.bannerTitle}>Ramadhan Mubarak!</Text>
               <Text style={styles.bannerSub}>Selamat menjalankan ibadah puasa</Text>
            </View>
          </View>
        </View>

        <View style={styles.doaHeader}>
          <Text style={styles.sectionTitle}>Aminkan doa saudaramu</Text>
          <TouchableOpacity style={styles.buatDoaBtn}>
            <Text style={styles.buatDoaText}>Buat doa </Text>
            <Plus size={16} color="#7a8f8f" />
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalDoa} contentContainerStyle={{ paddingRight: 20 }}>
          {DUMMY_DOA.map((item) => (
            <DoaCard key={item.id} name={item.name} time={item.time} title={item.title} desc={item.desc} count={item.aamiinCount} />
          ))}
        </ScrollView>

        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>Semua operasional aplikasi ini di develop dengan individu bukan kelompok</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Komponen helper (PrayerTime, MenuItem, DoaCard) dan Styles tetap sama seperti sebelumnya...
const PrayerTime = ({ label, time, icon, active }: any) => (
  <View style={styles.prayerItem}>
    <Text style={styles.prayerLabel}>{label}</Text>
    <View style={styles.iconWrapper}>{icon}</View>
    <View style={active ? styles.activeUnderline : null}>
      <Text style={[styles.prayerTimeText, active && styles.activeTimeText]}>{time}</Text>
    </View>
  </View>
);

const MenuItem = ({ icon, label, onPress }: any) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.iconCircle}>{icon}</View>
    <Text style={styles.menuLabel}>{label}</Text>
  </TouchableOpacity>
);

const DoaCard = ({ name, time, title, desc, count }: any) => (
  <View style={styles.doaCard}>
    <View style={styles.cardHeader}>
      <Image source={require('../../assets/images/logo.png')} style={styles.miniAvatar} />
      <View>
        <Text style={styles.cardName}>{name}</Text>
        <Text style={styles.cardTime}>{time}</Text>
      </View>
    </View>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardDesc} numberOfLines={3}>{desc}</Text>
    <View style={styles.cardFooter}>
      <TouchableOpacity style={styles.actionBtn}>
        <Heart size={14} color="#7a8f8f" />
        <Text style={styles.actionText}> Aamiin ({count})</Text>
      </TouchableOpacity>
      <TouchableOpacity><Share2 size={14} color="#7a8f8f" /></TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff7e8' },
  headerContainer: { height: 350, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, overflow: 'hidden' },
  headerBg: { width: '100%', height: '100%' },
  gradient: { flex: 1, padding: 25, paddingTop: 50 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dateText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  locationText: { color: 'white', fontSize: 11, opacity: 0.8 },
  timeContainer: { alignItems: 'center', marginTop: 10 },
  mainTime: { color: 'white', fontSize: 75, fontWeight: '400' },
  countdownText: { color: 'white', fontSize: 13, marginTop: -5 },
  prayerTimesRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 25 },
  prayerItem: { alignItems: 'center' },
  iconWrapper: { marginVertical: 4 },
  prayerLabel: { color: 'white', fontSize: 10, opacity: 0.7 },
  prayerTimeText: { color: 'white', fontSize: 12, fontWeight: '500' },
  activeTimeText: { fontWeight: 'bold' },
  activeUnderline: { borderBottomWidth: 2, borderBottomColor: 'white', paddingBottom: 2 },
  searchSection: { paddingHorizontal: 20, marginTop: 20 },
  searchBar: { flexDirection: 'row', backgroundColor: '#D7D5CA', borderRadius: 15, height: 50, alignItems: 'center', paddingHorizontal: 15 },
  searchInput: { flex: 1, fontSize: 14, color: '#7a8f8f' },
  menuGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 15, marginTop: 20 },
  menuItem: { width: '25%', alignItems: 'center', marginBottom: 20 },
  iconCircle: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#D7D5CA', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  menuLabel: { fontSize: 10, color: '#444', fontWeight: '600', textAlign: 'center' },
  bannerContainer: { paddingHorizontal: 20, marginBottom: 20 },
  banner: { padding: 15, borderRadius: 15, backgroundColor: '#7a8f8f', flexDirection: 'row', alignItems: 'center' },
  moonIconWrapper: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255, 255, 255, 0.15)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#a3b5b5' },
  bannerContent: { marginLeft: 15 },
  bannerTitle: { fontWeight: 'bold', fontSize: 16, color: 'white' },
  bannerSub: { fontSize: 11, color: 'white', opacity: 0.8 },
  doaHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 15, alignItems: 'center' },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#333' },
  buatDoaBtn: { flexDirection: 'row', alignItems: 'center' },
  buatDoaText: { color: '#7a8f8f', fontWeight: 'bold', fontSize: 13 },
  horizontalDoa: { paddingLeft: 20, marginBottom: 40 },
  doaCard: { backgroundColor: '#D7D5CA', width: width * 0.7, padding: 15, borderRadius: 15, marginRight: 15 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  miniAvatar: { width: 30, height: 30, borderRadius: 15, marginRight: 10 },
  cardName: { fontWeight: 'bold', fontSize: 13, color: '#333' },
  cardTime: { fontSize: 10, color: '#666' },
  cardTitle: { fontWeight: 'bold', fontSize: 13, color: '#444' },
  cardDesc: { fontSize: 11, color: '#555', lineHeight: 16 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, borderTopWidth: 0.5, borderTopColor: '#bbb', paddingTop: 8 },
  actionBtn: { flexDirection: 'row', alignItems: 'center' },
  actionText: { fontSize: 11, color: '#7a8f8f', fontWeight: 'bold' },
  footerInfo: { paddingHorizontal: 40, paddingBottom: 60, alignItems: 'center', marginBottom: 90 },
  footerText: { textAlign: 'center', color: '#999', fontSize: 10 }
});