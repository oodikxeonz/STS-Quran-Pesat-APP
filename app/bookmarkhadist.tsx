import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { ChevronLeft, Bookmark } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

interface HaditsItem {
  no: string;
  judul: string;
  arab: string;
  indo: string;
}

export default function BookmarkHadits() {
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<HaditsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookmarkedHadits();
  }, []);

  const loadBookmarkedHadits = async () => {
    try {
      setLoading(true);
      const savedIds = await AsyncStorage.getItem('bookmarked_hadits');
      
      if (savedIds) {
        const idsArray: string[] = JSON.parse(savedIds);
        const response = await axios.get('https://muslim-api-three.vercel.app/v1/hadits');
        const allData: HaditsItem[] = response.data.data;

        const filtered = allData.filter(item => idsArray.includes(item.no));
        setBookmarks(filtered);
      }
    } catch (e) {
      console.error("Gagal memuat bookmark:", e);
    } finally {
      setLoading(false);
    }
  };

  const removeBookmark = async (id: string) => {
    try {
      const savedIds = await AsyncStorage.getItem('bookmarked_hadits');
      if (savedIds) {
        let idsArray: string[] = JSON.parse(savedIds);
        idsArray = idsArray.filter(item => item !== id);
        
        await AsyncStorage.setItem('bookmarked_hadits', JSON.stringify(idsArray));
        
        // Update state lokal
        setBookmarks(bookmarks.filter(item => item.no !== id));

        // POPUP ALERT
        Alert.alert("Bookmark Hadits", "Hadits berhasil dihapus dari bookmark");
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f6ee" />
      <SafeAreaView style={styles.container}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={26} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bookmark Hadits</Text>
          <View style={{ width: 26 }} /> 
        </View>

        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#7a8f8f" />
          </View>
        ) : (
          <ScrollView 
            contentContainerStyle={styles.scrollContent} 
            showsVerticalScrollIndicator={false}
          >
            {bookmarks.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>Belum ada hadits yang disimpan.</Text>
              </View>
            ) : (
              bookmarks.map((item) => (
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
                      style={styles.tersimpanButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        removeBookmark(item.no);
                      }}
                    >
                      <Bookmark size={16} color="#fff" fill="#fff" />
                      <Text style={styles.tersimpanText}>Tersimpan</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))
            )}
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
  scrollContent: { paddingHorizontal: 15, paddingTop: 10, paddingBottom: 20 },
  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyContainer: { flex: 1, alignItems: 'center', marginTop: 50 },
  emptyText: { color: '#999', fontSize: 14 },
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    padding: 15, 
    marginBottom: 15, 
    borderWidth: 1, 
    borderColor: '#efefef',
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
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
  tersimpanButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6, 
    paddingVertical: 6, 
    paddingHorizontal: 14, 
    borderRadius: 8, 
    backgroundColor: '#7a8f8f', 
  },
  tersimpanText: { fontSize: 13, color: '#fff', fontWeight: '600' },
});