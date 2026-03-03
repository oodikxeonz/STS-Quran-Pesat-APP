import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Alert
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { ArrowLeft, Trash2, BookmarkX } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface BookmarkItem {
  id: number;
  surahName: string;
  nomorSurah: number;
  verseNumber: number;
  arabic: string;
}

export default function BookmarkScreen() {
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);

  const loadBookmarks = async () => {
    try {
      const data = await AsyncStorage.getItem('quran_bookmarks');
      setBookmarks(data ? JSON.parse(data) : []);
    } catch (e) { console.error(e); }
  };

  useFocusEffect(useCallback(() => { loadBookmarks(); }, []));

  const removeBookmark = (id: number) => {
    Alert.alert("Hapus Bookmark", "Hapus ayat ini dari daftar?", [
      { text: "Batal", style: "cancel" },
      { text: "Hapus", style: "destructive", onPress: async () => {
          const updated = bookmarks.filter((item) => item.id !== id);
          setBookmarks(updated);
          await AsyncStorage.setItem('quran_bookmarks', JSON.stringify(updated));
      }}
    ]);
  };

  const clearAllBookmarks = () => {
    Alert.alert("Hapus Semua", "Yakin ingin menghapus semua bookmark?", [
      { text: "Batal", style: "cancel" },
      { text: "Hapus Semua", style: "destructive", onPress: async () => {
          setBookmarks([]);
          await AsyncStorage.removeItem('quran_bookmarks');
      }}
    ]);
  };

  const renderBookmarkItem = ({ item }: { item: BookmarkItem }) => (
    <TouchableOpacity 
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => router.push({
        pathname: "/detailquran",
        params: { nomor: item.nomorSurah, scrollToVerse: item.verseNumber }
      })}
    >
      <View style={styles.cardHeader}>
        <View style={styles.leftHeader}>
          <View style={styles.numberCircle}>
            <Text style={styles.numberText}>{item.verseNumber}</Text>
          </View>
          <View style={styles.titleInfo}>
            <Text style={styles.surahNameText}>{item.surahName}</Text>
            <Text style={styles.ayatLabel}>Ayat {item.verseNumber}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.deleteButton} 
          onPress={() => removeBookmark(item.id)}
        >
          <Trash2 size={18} color="#e57373" />
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={styles.arabText}>{item.arabic}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.appBar}>
        <View style={styles.leftBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft color="#5f7171" size={26} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bookmark</Text>
        </View>
        {bookmarks.length > 0 && (
          <TouchableOpacity onPress={clearAllBookmarks}>
            <Trash2 color="#e57373" size={24} />
          </TouchableOpacity>
        )}
      </View>

      {bookmarks.length > 0 ? (
        <FlatList 
          data={bookmarks} 
          keyExtractor={(item) => item.id.toString()} 
          renderItem={renderBookmarkItem} 
          contentContainerStyle={styles.listContainer} 
        />
      ) : (
        <View style={styles.emptyContainer}>
          <BookmarkX size={80} color="#9fb1b1" strokeWidth={1} />
          <Text style={styles.emptyTitle}>Belum ada bookmark</Text>
          <Text style={styles.emptyDesc}>Tap icon pada ayat untuk menyimpan</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff7e8' },
  appBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 45, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: '#f1ede2' },
  leftBar: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginLeft: 15 },
  listContainer: { padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 15, padding: 15, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 },
  leftHeader: { flexDirection: 'row', alignItems: 'center' },
  numberCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#7a8f8f', justifyContent: 'center', alignItems: 'center' },
  numberText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  titleInfo: { marginLeft: 12 },
  surahNameText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  ayatLabel: { fontSize: 12, color: '#777' },
  deleteButton: { padding: 5 },
  content: { alignItems: 'flex-end' },
  arabText: { fontSize: 22, color: '#333', fontWeight: '600', marginBottom: 5, textAlign: 'right', width: '100%' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: '#5f7171', marginTop: 20 },
  emptyDesc: { fontSize: 14, color: '#9fb1b1', textAlign: 'center', marginTop: 8 },
});