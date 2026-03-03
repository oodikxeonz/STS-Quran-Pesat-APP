import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  Modal,
  Pressable,
  Share,
} from 'react-native';
import { ChevronLeft, Bookmark, Volume2, Copy, Share2, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import * as Clipboard from 'expo-clipboard';

interface DzikirItem {
  id: string;
  arab: string;
  type: string;
  ulang: string;
}

export default function BookmarkDzikir() {
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<DzikirItem[]>([]);
  
  // State untuk Modal Detail
  const [selectedDzikir, setSelectedDzikir] = useState<DzikirItem | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    try {
      const saved = await AsyncStorage.getItem('bookmarked_dzikir');
      if (saved) setBookmarks(JSON.parse(saved));
    } catch (e) {
      console.error(e);
    }
  };

  const removeBookmark = async (item: DzikirItem) => {
    try {
      const newBookmarks = bookmarks.filter((fav) => fav.id !== item.id);
      setBookmarks(newBookmarks);
      await AsyncStorage.setItem('bookmarked_dzikir', JSON.stringify(newBookmarks));
      
      // Jika modal sedang terbuka, tutup modalnya
      if (isModalVisible) closeDetail();
      
      Alert.alert("Bookmark Dzikir", "Dzikir dihapus dari bookmark");
    } catch (e) {
      console.error(e);
    }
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

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" translucent={false} />
      <SafeAreaView style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bookmark Dzikir</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {bookmarks.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Belum ada dzikir yang disimpan.</Text>
            </View>
          ) : (
            bookmarks.map((item) => (
              <Pressable key={item.id} style={styles.card} onPress={() => openDetail(item)}>
                <View style={styles.cardHeader}>
                  <Text style={styles.dzikirNum}>Dzikir #{item.id.split('-')[1] || '?'}</Text>
                  <View style={styles.typeBadge}>
                    <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
                  </View>
                  <View style={{ flex: 1 }} />
                  <View style={styles.ulangBadge}>
                    <Text style={styles.ulangText}>x-</Text>
                  </View>
                </View>
                <Text style={styles.arabText} numberOfLines={3}>{item.arab}</Text>
                <View style={styles.cardFooter}>
                  <TouchableOpacity 
                    style={styles.simpanButtonActive}
                    onPress={() => removeBookmark(item)}
                  >
                    <Bookmark size={16} color="#fff" fill="#fff" />
                    <Text style={styles.simpanTextActive}>Tersimpan</Text>
                  </TouchableOpacity>
                </View>
              </Pressable>
            ))
          )}
        </ScrollView>

        {/* MODAL DETAIL (CLONING DARI DZIKIR.TSX) */}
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
                    style={[styles.iconBtn, {backgroundColor: '#eef2f2'}]}
                    onPress={() => selectedDzikir && removeBookmark(selectedDzikir)}
                  >
                    <Bookmark size={20} color="#333" fill="#333" />
                    <Text style={styles.iconBtnText}>Tersimpan</Text>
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

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#f9f6ee' },
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 15, marginTop: 25 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#444' },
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
  simpanButtonActive: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 5, paddingHorizontal: 12, borderRadius: 8, backgroundColor: '#7a8f8f' },
  simpanTextActive: { fontSize: 13, color: '#fff', fontWeight: '600' },
  emptyState: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: '#aaa', fontSize: 14 },
  // MODAL STYLES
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