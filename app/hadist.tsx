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
  TextInput,
  Alert,
} from 'react-native';
import { ChevronLeft, Bookmark, Search } from 'lucide-react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface HaditsItem {
  no: string;
  judul: string;
  arab: string;
  indo: string;
}

export default function HaditsScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [haditsData, setHaditsData] = useState<HaditsItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  // Load data awal
  useEffect(() => {
    fetchHadits();
  }, []);

  // Biar icon sinkron saat balik dari halaman Bookmark
  useFocusEffect(
    useCallback(() => {
      loadBookmarks();
    }, [])
  );

  const fetchHadits = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://muslim-api-three.vercel.app/v1/hadits');
      setHaditsData(response.data.data);
    } catch (error) {
      console.error("Gagal ambil data hadits:", error);
      Alert.alert("Error", "Gagal memuat data hadits.");
    } finally {
      setLoading(false);
    }
  };

  const loadBookmarks = async () => {
    try {
      const saved = await AsyncStorage.getItem('bookmarked_hadits');
      if (saved) {
        setBookmarks(JSON.parse(saved));
      } else {
        setBookmarks([]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleBookmark = async (id: string) => {
    try {
      let newBookmarks = [...bookmarks];
      if (newBookmarks.includes(id)) {
        // PROSES HAPUS
        newBookmarks = newBookmarks.filter(item => item !== id);
        Alert.alert("Bookmark Hadits", "Hadits berhasil dihapus dari bookmark");
      } else {
        // PROSES SIMPAN
        newBookmarks.push(id);
        Alert.alert("Bookmark Hadits", "Hadits berhasil disimpan ke bookmark");
      }
      setBookmarks(newBookmarks);
      await AsyncStorage.setItem('bookmarked_hadits', JSON.stringify(newBookmarks));
    } catch (e) {
      console.error(e);
    }
  };

  const filteredData = haditsData.filter(item =>
    item.judul.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" translucent={false} />
      
      <SafeAreaView style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Hadits</Text>
          <TouchableOpacity onPress={() => router.push('/bookmarkhadist')}>
            <Bookmark 
              size={24} 
              color="#7a8f8f" 
              fill={bookmarks.length > 0 ? "#7a8f8f" : "none"} 
            />
          </TouchableOpacity>
        </View>

        {/* SEARCH BAR */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#bbb" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari judul hadits..."
            placeholderTextColor="#bbb"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* LIST HADITS */}
        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#7a8f8f" />
          </View>
        ) : (
          <ScrollView 
            contentContainerStyle={styles.scrollContent} 
            showsVerticalScrollIndicator={false}
          >
            {filteredData.map((item) => (
              <TouchableOpacity 
                key={item.no} 
                style={styles.card}
                activeOpacity={0.7}
                onPress={() => router.push({
                  pathname: '/detailhadist',
                  params: { 
                    no: item.no,
                    judul: item.judul,
                    arab: item.arab,
                    indo: item.indo
                  }
                })}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.haditsTitle}>{item.judul}</Text>
                  <View style={styles.noBadge}>
                    <Text style={styles.noText}>#{item.no}</Text>
                  </View>
                </View>

                <Text style={styles.arabText} numberOfLines={2}>
                  {item.arab}
                </Text>
                
                <Text style={styles.indoText} numberOfLines={2}>
                  {item.indo}
                </Text>

                <View style={styles.cardFooter}>
                  <TouchableOpacity 
                    style={[
                      styles.simpanButton, 
                      bookmarks.includes(item.no) && styles.simpanActive
                    ]}
                    onPress={(e) => {
                      e.stopPropagation();
                      toggleBookmark(item.no);
                    }}
                  >
                    <Bookmark 
                      size={16} 
                      color={bookmarks.includes(item.no) ? "#fff" : "#7a8f8f"} 
                      fill={bookmarks.includes(item.no) ? "#fff" : "none"} 
                    />
                    <Text style={[
                      styles.simpanText, 
                      bookmarks.includes(item.no) && { color: '#fff' }
                    ]}>
                      {bookmarks.includes(item.no) ? "Tersimpan" : "Simpan"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#f9f6ee' },
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 15, 
    paddingVertical: 15,
    marginTop: 25,
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#444' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#eee',
    height: 50,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: '#333' },
  scrollContent: { paddingHorizontal: 15, paddingBottom: 20 },
  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    padding: 15, 
    marginBottom: 15, 
    borderWidth: 1, 
    borderColor: '#efefef',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start',
    marginBottom: 10 
  },
  haditsTitle: { 
    flex: 1, 
    fontSize: 15, 
    fontWeight: '700', 
    color: '#333',
    marginRight: 10
  },
  noBadge: { 
    backgroundColor: '#f0f4f4', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 6 
  },
  noText: { fontSize: 11, color: '#999', fontWeight: '700' },
  arabText: { 
    fontSize: 18, 
    color: '#444', 
    textAlign: 'right', 
    lineHeight: 32, 
    marginBottom: 10,
    fontWeight: '500' 
  },
  indoText: { 
    fontSize: 13, 
    color: '#777', 
    lineHeight: 20, 
    marginBottom: 15 
  },
  cardFooter: { 
    borderTopWidth: 1, 
    borderTopColor: '#f8f8f8', 
    paddingTop: 12, 
    alignItems: 'flex-end' 
  },
  simpanButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6, 
    paddingVertical: 6, 
    paddingHorizontal: 14, 
    borderRadius: 8, 
    backgroundColor: '#f9f9f9', 
    borderWidth: 1, 
    borderColor: '#eee' 
  },
  simpanActive: { backgroundColor: '#7a8f8f', borderColor: '#7a8f8f' },
  simpanText: { fontSize: 13, color: '#7a8f8f', fontWeight: '600' },
});