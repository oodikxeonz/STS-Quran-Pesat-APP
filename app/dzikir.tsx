import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  Modal,
  Pressable,
  Share,
  Alert,
} from 'react-native';
import { ChevronLeft, Bookmark, Volume2, Copy, Share2, X } from 'lucide-react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import axios from 'axios';
import * as Speech from 'expo-speech';
import * as Clipboard from 'expo-clipboard';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface DzikirItem {
  id: string;
  arab: string;
  type: string;
  ulang: string;
  indo?: string;
}

export default function DzikirScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Dzikir Harian');
  const [filter, setFilter] = useState('Semua');
  const [loading, setLoading] = useState(true);
  const [dzikirData, setDzikirData] = useState<DzikirItem[]>([]);
  const [bookmarks, setBookmarks] = useState<DzikirItem[]>([]);
  
  const [selectedDzikir, setSelectedDzikir] = useState<DzikirItem | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const categories = ['Semua', 'Pagi', 'Sore', 'Solat'];

  // Biar sinkron pas balik dari halaman bookmark, kita pakai useFocusEffect
  useFocusEffect(
    useCallback(() => {
      loadBookmarks();
    }, [])
  );

  useEffect(() => {
    fetchDzikir();
  }, []);

  const fetchDzikir = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://muslim-api-three.vercel.app/v1/dzikir');
      const formattedData = response.data.data.map((item: any, index: number) => ({
        ...item,
        id: `dzikir-${index}-${item.type.toLowerCase()}` 
      }));
      setDzikirData(formattedData);
    } catch (error) {
      console.error("Gagal ambil data dzikir:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadBookmarks = async () => {
    try {
      const saved = await AsyncStorage.getItem('bookmarked_dzikir');
      if (saved) {
        setBookmarks(JSON.parse(saved));
      } else {
        setBookmarks([]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleBookmark = async (item: DzikirItem) => {
    try {
      let newBookmarks = [...bookmarks];
      const isExist = newBookmarks.find(fav => fav.id === item.id);

      if (isExist) {
        // Hapus Bookmark
        newBookmarks = newBookmarks.filter(fav => fav.id !== item.id);
        setBookmarks(newBookmarks);
        await AsyncStorage.setItem('bookmarked_dzikir', JSON.stringify(newBookmarks));
        Alert.alert("Bookmark Dzikir", "Dzikir dihapus dari bookmark");
      } else {
        // Tambah Bookmark
        newBookmarks.push(item);
        setBookmarks(newBookmarks);
        await AsyncStorage.setItem('bookmarked_dzikir', JSON.stringify(newBookmarks));
        Alert.alert("Bookmark Dzikir", "Dzikir berhasil disimpan ke bookmark");
      }
    } catch (e) {
      console.error("Gagal update bookmark", e);
    }
  };

  const isBookmarked = (id: string) => bookmarks.some(fav => fav.id === id);

  const handleTabPress = (tabName: string) => {
    setActiveTab(tabName);
  };

  const openDetail = (item: DzikirItem) => {
    setSelectedDzikir(item);
    setIsModalVisible(true);
  };

  const closeDetail = () => {
    Speech.stop();
    setIsSpeaking(false);
    setIsModalVisible(false);
  };

  const handleSpeech = (text: string) => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      Speech.speak(text, {
        language: 'ar',
        pitch: 1.0,
        rate: 0.85,
        onDone: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
    }
  };

  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert("Berhasil", "Teks Arab berhasil disalin!");
  };

  const onShare = async (text: string) => {
    try {
      await Share.share({ message: text });
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = dzikirData.filter(item => {
    if (filter === 'Semua') return true;
    return item.type.toLowerCase() === filter.toLowerCase();
  });

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" translucent={false} />
      
      <SafeAreaView style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Dzikir</Text>
          <TouchableOpacity onPress={() => router.push('/bookmarkdzikir')}>
            <Bookmark size={24} color="#7a8f8f" fill={bookmarks.length > 0 ? "#7a8f8f" : "none"} />
          </TouchableOpacity>
        </View>

        {/* TOP TAB */}
        <View style={styles.topTabContainer}>
          <TouchableOpacity 
            style={[styles.topTab, activeTab === 'Dzikir Harian' && styles.topTabActive]}
            onPress={() => handleTabPress('Dzikir Harian')}
          >
            <Text style={[styles.topTabText, activeTab === 'Dzikir Harian' && styles.topTabTextActive]}>
              Dzikir Harian
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.topTab, activeTab === 'Dzikir Duha' && styles.topTabActive]}
            onPress={() => handleTabPress('Dzikir Duha')}
          >
            <View style={styles.developBadge}>
              <Text style={styles.developText}>DEVELOP</Text>
            </View>
            <Text style={[styles.topTabText, activeTab === 'Dzikir Duha' && styles.topTabTextActive]}>
              Dzikir Duha
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'Dzikir Harian' ? (
          <>
            <View style={styles.filterRow}>
              {categories.map((cat) => (
                <TouchableOpacity 
                  key={cat}
                  onPress={() => setFilter(cat)}
                  style={[styles.filterPill, filter === cat && styles.filterPillActive]}
                >
                  <Text style={[styles.filterText, filter === cat && styles.filterTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {loading ? (
              <ActivityIndicator size="large" color="#7a8f8f" style={{marginTop: 50}} />
            ) : (
              <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {filteredData.map((item) => (
                  <Pressable key={item.id} style={styles.card} onPress={() => openDetail(item)}>
                    <View style={styles.cardHeader}>
                      <Text style={styles.dzikirNum}>Dzikir</Text>
                      <View style={styles.typeBadge}>
                        <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
                      </View>
                      <View style={{flex: 1}} />
                      <View style={styles.ulangBadge}>
                        <Text style={styles.ulangText}>{item.ulang}</Text>
                      </View>
                    </View>

                    <Text style={styles.arabText} numberOfLines={3}>{item.arab}</Text>
                    
                    <View style={styles.cardFooter}>
                      <TouchableOpacity 
                        style={[styles.simpanButton, isBookmarked(item.id) && styles.simpanActive]}
                        onPress={() => toggleBookmark(item)}
                      >
                        <Bookmark size={16} color={isBookmarked(item.id) ? "#fff" : "#7a8f8f"} fill={isBookmarked(item.id) ? "#fff" : "none"} />
                        <Text style={[styles.simpanText, isBookmarked(item.id) && {color: '#fff'}]}>
                          {isBookmarked(item.id) ? "Tersimpan" : "Simpan"}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </Pressable>
                ))}
              </ScrollView>
            )}
          </>
        ) : (
          /* Tampilan Dzikir Duha */
          <View style={styles.placeholderContainer}>
            <View style={styles.placeholderCard}>
              <Text style={styles.placeholderTitle}>Dzikir Duha</Text>
              <Text style={styles.placeholderDesc}>
                Dzikir Duha adalah dzikir yang dianjurkan untuk dibaca pada waktu dhuha, 
                yaitu setelah matahari terbit hingga sebelum masuk waktu zuhur. 
                Dzikir ini memiliki banyak keutamaan, termasuk mendapatkan pahala 
                dan keberkahan di hari tersebut.
              </Text>
              <View style={{ height: 1, backgroundColor: '#f0f0f0', marginVertical: 15 }} />
              <Text style={styles.placeholderFooter}>
                Dzikir Duha akan segera hadir di update berikutnya, insya Allah. 
                Pantau terus kode.in untuk fitur-fitur terbaru lainnya!
              </Text>
            </View>
          </View>
        )}

        {/* MODAL DETAIL */}
        <Modal visible={isModalVisible} transparent={true} animationType="slide" statusBarTranslucent={true} onRequestClose={closeDetail}>
          <View style={styles.modalOverlay}>
            <Pressable style={styles.dismissArea} onPress={closeDetail} />
            <View style={styles.bottomSheet}>
              <View style={styles.sheetHandle} />
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>Dzikir {selectedDzikir?.type}</Text>
                <TouchableOpacity onPress={closeDetail}><X size={22} color="#7a8f8f" /></TouchableOpacity>
              </View>
              <ScrollView style={styles.sheetBody} showsVerticalScrollIndicator={false}>
                <Text style={styles.arabTextLarge}>{selectedDzikir?.arab}</Text>
              </ScrollView>
              <View style={styles.actionContainer}>
                <TouchableOpacity 
                  style={[styles.btnDengarkan, isSpeaking && { backgroundColor: '#f0fdfa', borderColor: '#3d6666' }]}
                  onPress={() => selectedDzikir && handleSpeech(selectedDzikir.arab)}
                >
                  <Volume2 size={22} color={isSpeaking ? "#ff6b6b" : "#3d6666"} />
                  <Text style={[styles.btnDengarkanText, isSpeaking && { color: '#ff6b6b' }]}>
                    {isSpeaking ? "Berhenti" : "Dengarkan"}
                  </Text>
                </TouchableOpacity>

                <View style={styles.rowButtons}>
                  <TouchableOpacity 
                    style={[styles.iconBtn, selectedDzikir && isBookmarked(selectedDzikir.id) && {backgroundColor: '#eef2f2'}]}
                    onPress={() => selectedDzikir && toggleBookmark(selectedDzikir)}
                  >
                    <Bookmark size={20} color="#333" fill={selectedDzikir && isBookmarked(selectedDzikir.id) ? "#333" : "none"} />
                    <Text style={styles.iconBtnText}>{selectedDzikir && isBookmarked(selectedDzikir.id) ? "Tersimpan" : "Simpan"}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.iconBtn} onPress={() => selectedDzikir && copyToClipboard(selectedDzikir.arab)}>
                    <Copy size={20} color="#333" />
                    <Text style={styles.iconBtnText}>Copy</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.iconBtn, styles.btnShare]} onPress={() => selectedDzikir && onShare(selectedDzikir.arab)}>
                    <Share2 size={20} color="#fff" />
                    <Text style={[styles.iconBtnText, {color: '#fff'}]}>Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </View>
  );
}

// ... styles tetap sama seperti kodingan sebelumnya ...
const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#f9f6ee' },
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 15, marginTop: 25 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#444' },
  topTabContainer: { flexDirection: 'row', backgroundColor: '#ebe7d9', marginHorizontal: 15, borderRadius: 10, padding: 4 },
  topTab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8, position: 'relative' },
  topTabActive: { backgroundColor: '#fff' },
  topTabText: { color: '#888', fontWeight: '600', fontSize: 14 },
  topTabTextActive: { color: '#7a8f8f' },
  developBadge: { position: 'absolute', top: -8, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e67e22', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 5, zIndex: 10 },
  developText: { fontSize: 8, color: '#e67e22', fontWeight: '800' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 15, marginVertical: 15, gap: 8 },
  filterPill: { flex: 1, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', backgroundColor: '#fff' },
  filterPillActive: { backgroundColor: '#3d6666', borderColor: '#3d6666' },
  filterText: { fontSize: 13, color: '#666', fontWeight: '500' },
  filterTextActive: { color: '#fff' },
  scrollContent: { paddingHorizontal: 15, paddingBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 15, padding: 15, marginBottom: 15, borderWidth: 1, borderColor: '#efefef' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  dzikirNum: { fontSize: 12, color: '#aaa', fontWeight: '600' },
  typeBadge: { backgroundColor: '#e6f2f2', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, marginLeft: 10 },
  typeText: { fontSize: 10, color: '#7a8f8f', fontWeight: '700' },
  ulangBadge: { backgroundColor: '#f0f0f0', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  ulangText: { fontSize: 12, color: '#888' },
  arabText: { fontSize: 22, color: '#333', textAlign: 'right', lineHeight: 45, fontWeight: '500', marginVertical: 10 },
  cardFooter: { borderTopWidth: 1, borderTopColor: '#f5f5f5', paddingTop: 12, alignItems: 'flex-end' },
  simpanButton: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 5, paddingHorizontal: 12, borderRadius: 8, backgroundColor: '#f9f9f9', borderWidth: 1, borderColor: '#eee' },
  simpanActive: { backgroundColor: '#7a8f8f', borderColor: '#7a8f8f' },
  simpanText: { fontSize: 13, color: '#7a8f8f', fontWeight: '600' },
  placeholderContainer: { flex: 1, padding: 20 },
  placeholderCard: { backgroundColor: '#fff', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#eee' },
  placeholderTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 15 },
  placeholderDesc: { fontSize: 14, color: '#666', lineHeight: 22, marginBottom: 20 },
  placeholderFooter: { fontSize: 13, color: '#aaa', fontStyle: 'italic' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  dismissArea: { flex: 1 },
  bottomSheet: { backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingHorizontal: 20, paddingBottom: 40, maxHeight: '80%' },
  sheetHandle: { width: 40, height: 5, backgroundColor: '#eee', borderRadius: 10, alignSelf: 'center', marginTop: 12 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 10 },
  sheetTitle: { fontSize: 14, color: '#aaa', fontWeight: '600' },
  sheetBody: { marginVertical: 20 },
  arabTextLarge: { fontSize: 32, color: '#333', textAlign: 'center', lineHeight: 60, fontWeight: '500' },
  actionContainer: { gap: 12 },
  btnDengarkan: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, borderWidth: 1.5, borderColor: '#eee', paddingVertical: 14, borderRadius: 15 },
  btnDengarkanText: { fontSize: 16, fontWeight: '700', color: '#333' },
  rowButtons: { flexDirection: 'row', gap: 10 },
  iconBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, borderWidth: 1, borderColor: '#eee', paddingVertical: 14, borderRadius: 15, backgroundColor: '#fcfcfc' },
  btnShare: { backgroundColor: '#7a8f8f', borderColor: '#7a8f8f' },
  iconBtnText: { fontSize: 14, fontWeight: '600', color: '#333' },
});