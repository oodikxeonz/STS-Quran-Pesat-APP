import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Share,
  Alert,
} from 'react-native';
import { ChevronLeft, RotateCcw, Bookmark, Copy, Share2 } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DetailHadits() {
  const router = useRouter();
  const params = useLocalSearchParams(); 
  const [isBookmarked, setIsBookmarked] = useState(false);

  const judul = params.judul || "Detail Hadits";
  const arab = params.arab || "";
  const indo = params.indo || "";
  const id = params.no || "";

  useEffect(() => {
    checkBookmark();
  }, []);

  const checkBookmark = async () => {
    try {
      const saved = await AsyncStorage.getItem('bookmarked_hadits');
      if (saved) {
        const ids = JSON.parse(saved);
        setIsBookmarked(ids.includes(id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleBookmark = async () => {
    try {
      const saved = await AsyncStorage.getItem('bookmarked_hadits');
      let ids = saved ? JSON.parse(saved) : [];
      
      if (isBookmarked) {
        // PROSES HAPUS
        ids = ids.filter((item: string) => item !== id);
        await AsyncStorage.setItem('bookmarked_hadits', JSON.stringify(ids));
        setIsBookmarked(false);
        Alert.alert("Bookmark Hadits", "Hadits berhasil dihapus dari bookmark");
      } else {
        // PROSES SIMPAN
        ids.push(id);
        await AsyncStorage.setItem('bookmarked_hadits', JSON.stringify(ids));
        setIsBookmarked(true);
        Alert.alert("Bookmark Hadits", "Hadits berhasil disimpan ke bookmark");
      }
    } catch (e) {
      console.error(e);
      Alert.alert("Error", "Gagal memperbarui bookmark.");
    }
  };

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(`${judul}\n\n${arab}\n\n${indo}`);
    Alert.alert("Sukses", "Hadits berhasil disalin ke clipboard.");
  };

  const onShare = async () => {
    try {
      await Share.share({ message: `${judul}\n\n${arab}\n\n${indo}` });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" />
      <SafeAreaView style={styles.container}>
        
        {/* TOP NAVBAR */}
        <View style={styles.navbar}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.navbarTitle}>Detail Hadits</Text>
          <TouchableOpacity onPress={() => checkBookmark()}>
            <RotateCcw size={22} color="#7a8f8f" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* HEADER CARD (HIJAU GELAP) */}
          <View style={styles.headerCard}>
            <View style={styles.headerRow}>
              <Text style={styles.labelTitle}>DETAIL HADITS</Text>
              <View style={styles.toggleIndicator} />
            </View>
            <Text style={styles.mainTitle}>{judul}</Text>
          </View>

          {/* ARABIC CARD */}
          <View style={styles.contentCard}>
            <Text style={styles.labelSection}>TEKS ARAB</Text>
            <Text style={styles.arabicText}>{arab}</Text>
          </View>

          {/* TRANSLATION CARD */}
          <View style={styles.contentCard}>
            <Text style={styles.labelSection}>TERJEMAHAN</Text>
            <Text style={styles.translationText}>{indo}</Text>
          </View>

        </ScrollView>

        {/* BOTTOM ACTION BUTTONS */}
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.actionBtn} onPress={toggleBookmark}>
            <Bookmark size={20} color="#333" fill={isBookmarked ? "#333" : "none"} />
            <Text style={styles.actionBtnText}>{isBookmarked ? "Tersimpan" : "Simpan"}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={copyToClipboard}>
            <Copy size={20} color="#333" />
            <Text style={styles.actionBtnText}>Copy</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionBtn, styles.shareBtn]} onPress={onShare}>
            <Share2 size={20} color="#fff" />
            <Text style={[styles.actionBtnText, { color: '#fff' }]}>Share</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#f9f6ee' },
  container: { flex: 1 },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginTop: 25,
  },
  navbarTitle: { fontSize: 18, fontWeight: '700', color: '#444' },
  scrollContent: { paddingHorizontal: 15, paddingBottom: 30 },
  headerCard: {
    backgroundColor: '#3d6666',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  labelTitle: { color: '#a3bcbc', fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  toggleIndicator: { width: 35, height: 18, backgroundColor: '#fff', borderRadius: 10 },
  mainTitle: { color: '#fff', fontSize: 20, fontWeight: '700', lineHeight: 28 },
  contentCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  labelSection: { fontSize: 10, fontWeight: '700', color: '#7a8f8f', marginBottom: 15, letterSpacing: 0.5 },
  arabicText: { fontSize: 24, color: '#333', textAlign: 'right', lineHeight: 48, fontWeight: '500' },
  translationText: { fontSize: 14, color: '#555', lineHeight: 24, textAlign: 'left' },
  bottomActions: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#f9f6ee',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  shareBtn: { backgroundColor: '#3d6666', borderColor: '#3d6666' },
  actionBtnText: { fontSize: 14, fontWeight: '700', color: '#333' },
});