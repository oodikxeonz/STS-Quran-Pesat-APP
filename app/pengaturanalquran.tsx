import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Switch,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, BookOpen, Volume2, Heart, ChevronRight } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PengaturanAlquran() {
  const router = useRouter();

  // State untuk semua pengaturan
  const [isModeQuran, setIsModeQuran] = useState(false);
  const [isWarnaTajwid, setIsWarnaTajwid] = useState(false);
  const [isSuaraAktif, setIsSuaraAktif] = useState(true);
  const [isAutoPlay, setIsAutoPlay] = useState(false);

  // Load data saat halaman dibuka
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const settings = await AsyncStorage.getItem('quran_settings');
      if (settings) {
        const parsed = JSON.parse(settings);
        setIsModeQuran(parsed.isModeQuran);
        setIsWarnaTajwid(parsed.isWarnaTajwid);
        setIsSuaraAktif(parsed.isSuaraAktif);
        setIsAutoPlay(parsed.isAutoPlay);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Fungsi simpan otomatis tiap kali ada perubahan
  const saveSetting = async (key: string, value: boolean) => {
    try {
      const current = await AsyncStorage.getItem('quran_settings');
      const settings = current ? JSON.parse(current) : {};
      settings[key] = value;
      await AsyncStorage.setItem('quran_settings', JSON.stringify(settings));
    } catch (e) {
      console.error(e);
    }
  };

  const SettingItem = ({ icon: Icon, title, desc, value, onValueChange, isSwitch = true, onPress = null }: any) => (
    <TouchableOpacity 
      activeOpacity={0.7} 
      onPress={onPress}
      style={styles.settingCard}
      disabled={isSwitch}
    >
      <View style={styles.iconContainer}>
        <Icon size={22} color="#7a8f8f" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingDesc}>{desc}</Text>
      </View>
      {isSwitch ? (
        <Switch
          trackColor={{ false: '#D1D1D1', true: '#7a8f8f' }}
          thumbColor={value ? '#fff' : '#f4f3f4'}
          onValueChange={(val) => {
            onValueChange(val);
            // Cari key berdasarkan title (sederhananya)
            const keyMap: any = {
              "Mode Al-Qur'an": "isModeQuran",
              "Warna Tajwid": "isWarnaTajwid",
              "Suara Aktif": "isSuaraAktif",
              "Auto Play Audio": "isAutoPlay"
            };
            saveSetting(keyMap[title], val);
          }}
          value={value}
        />
      ) : (
        <ChevronRight size={20} color="#7a8f8f" />
      )}
    </TouchableOpacity>
  );

  const SectionTitle = ({ title }: { title: string }) => (
    <Text style={styles.sectionTitle}>{title}</Text>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER */}
      <View style={styles.appBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft color="#333" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pengaturan Al-Qur'an</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* TAMPILAN */}
        <SectionTitle title="TAMPILAN" />
        <View style={styles.group}>
          <SettingItem 
            icon={BookOpen} 
            title="Mode Al-Qur'an" 
            desc="Sembunyikan latin & arti di halaman surah"
            value={isModeQuran}
            onValueChange={setIsModeQuran}
          />
          <View style={styles.divider} />
          <SettingItem 
            icon={BookOpen} 
            title="Warna Tajwid" 
            desc="Tandai tajwid dengan warna (unduh sekali)"
            value={isWarnaTajwid}
            onValueChange={setIsWarnaTajwid}
          />
        </View>

        {/* AUDIO */}
        <SectionTitle title="AUDIO" />
        <View style={styles.group}>
          <SettingItem 
            icon={Volume2} 
            title="Suara Aktif" 
            desc="Aktifkan efek suara"
            value={isSuaraAktif}
            onValueChange={setIsSuaraAktif}
          />
          <View style={styles.divider} />
          <SettingItem 
            icon={BookOpen} 
            title="Auto Play Audio" 
            desc="Putar audio otomatis saat buka surah"
            value={isAutoPlay}
            onValueChange={setIsAutoPlay}
          />
        </View>

        {/* LAINNYA */}
        <SectionTitle title="LAINNYA" />
        <View style={styles.group}>
          <SettingItem 
            icon={Heart} 
            title="Bookmark" 
            desc="Lihat ayat yang disimpan"
            isSwitch={false}
            onPress={() => router.push('/bookmark')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7e8',
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 15,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 15,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#a0a0a0',
    marginTop: 25,
    marginBottom: 10,
    letterSpacing: 1,
  },
  group: {
    backgroundColor: '#ede9dd',
    borderRadius: 15,
    overflow: 'hidden',
  },
  settingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  iconContainer: {
    width: 45,
    height: 45,
    backgroundColor: '#f1ede2',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginLeft: 15,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  settingDesc: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0dbcf',
    marginHorizontal: 15,
  }
});