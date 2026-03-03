import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, FlatList,
  Image, TouchableOpacity, Linking, ActivityIndicator,
  StatusBar, ScrollView
} from 'react-native';
import { BookOpen, ExternalLink } from 'lucide-react-native';

export default function Artikel() {
  const [loading, setLoading] = useState(true);
  const [news, setNews] = useState<any[]>([]);
  const [filteredNews, setFilteredNews] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState('Semua');

  // Kategori sesuai request
  const CATEGORIES = ['Semua', 'Islam', 'Ramadhan', 'Ibadah', 'Kisah Nabi', 'Tafsir', 'Doa'];

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await fetch(
        'https://api.rss2json.com/v1/api.json?rss_url=https://republika.co.id/rss/khazanah'
      );
      const json = await response.json();
      
      const processedItems = json.items.map((item: any) => {
        // Logika tarik gambar dari deskripsi (Republika sering taruh di sini)
        let imageUrl = item.thumbnail || (item.enclosure ? item.enclosure.link : null);
        
        if (!imageUrl || imageUrl === "" || imageUrl.includes("rss")) {
          const imgMatch = item.description.match(/src="([^">]+)"/i);
          imageUrl = imgMatch ? imgMatch[1] : 'https://static.republika.co.id/uploads/images/logo.png';
        }

        return { ...item, finalImage: imageUrl };
      });

      setNews(processedItems);
      setFilteredNews(processedItems);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (category: string) => {
    setActiveCategory(category);
    
    // Jika klik "Semua" atau "Islam", tampilkan semua berita (karena fungsinya sama)
    if (category === 'Semua' || category === 'Islam') {
      setFilteredNews(news);
    } else {
      // Filter spesifik untuk kategori lainnya
      const filtered = news.filter((item) => 
        item.title.toLowerCase().includes(category.toLowerCase()) ||
        item.description.toLowerCase().includes(category.toLowerCase())
      );
      setFilteredNews(filtered);
    }
  };

  const renderItem = ({ item }: { item: any }) => {
    const cleanDescription = item.description
      .replace(/<[^>]*>?/gm, '')
      .replace(/&nbsp;/g, ' ')
      .trim()
      .substring(0, 100) + '...';

    const pubDate = new Date(item.pubDate);
    const dateString = `${pubDate.getDate()} ${pubDate.toLocaleString('id-ID', { month: 'short' })} ${pubDate.getFullYear()}`;

    return (
      <View style={styles.newsCard}>
        <Image 
          source={{ uri: item.finalImage }} 
          style={styles.newsImage}
        />
        
        <View style={styles.cardBody}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>ISLAM</Text>
            </View>
            <Text style={styles.dateText}>{dateString}</Text>
          </View>

          <Text style={styles.newsTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.newsDescription} numberOfLines={2}>{cleanDescription}</Text>

          <View style={styles.cardFooter}>
            <Text style={styles.authorName}>{item.author || 'Republika'}</Text>
            <TouchableOpacity 
              style={styles.btnReadMore}
              onPress={() => Linking.openURL(item.link)}
            >
              <Text style={styles.readMoreText}>Baca Selengkapnya</Text>
              <ExternalLink size={14} color="#7a8f8f" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <BookOpen size={28} color="#5A716E" />
          <Text style={styles.headerTitle}>Artikel</Text>
        </View>
        <Text style={styles.headerSubtitle}>Kumpulan informasi Islami pilihan</Text>
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterContent}>
          {CATEGORIES.map((cat, index) => (
            <TouchableOpacity 
              key={index} 
              onPress={() => handleFilter(cat)}
              style={activeCategory === cat ? styles.categoryActive : styles.categoryInactive}
            >
              <Text style={activeCategory === cat ? styles.catActiveText : styles.catInactiveText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <View style={styles.centerLoading}>
          <ActivityIndicator size="large" color="#365E59" />
        </View>
      ) : (
        <FlatList
          data={filteredNews}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Berita tidak ditemukan</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f6ee' },
  header: { paddingHorizontal: 20, marginTop: 45 },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#333', marginLeft: 10 },
  headerSubtitle: { fontSize: 14, color: '#777', marginTop: 5 },
  filterContainer: { marginVertical: 15 },
  filterContent: { paddingHorizontal: 20 },
  categoryActive: { backgroundColor: '#365E59', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 25, marginRight: 10 },
  categoryInactive: { backgroundColor: '#FFF', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 25, marginRight: 10, borderWidth: 1, borderColor: '#eee' },
  catActiveText: { color: '#FFF', fontWeight: 'bold' },
  catInactiveText: { color: '#999' },
  listContent: { paddingHorizontal: 20, paddingBottom: 20 },
  newsCard: { backgroundColor: '#FFF', borderRadius: 15, marginBottom: 20, overflow: 'hidden', borderWidth: 1, borderColor: '#eee', elevation: 2 },
  newsImage: { width: '100%', height: 200, backgroundColor: '#ddd' },
  cardBody: { padding: 15 },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  categoryBadge: { backgroundColor: '#f0f4f4', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  categoryText: { fontSize: 11, color: '#7a8f8f', fontWeight: 'bold', textTransform: 'uppercase' },
  dateText: { fontSize: 11, color: '#999' },
  newsTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  newsDescription: { fontSize: 13, color: '#666', lineHeight: 18, marginBottom: 15 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#f5f5f5', paddingTop: 12 },
  authorName: { fontSize: 11, color: '#999' },
  btnReadMore: { flexDirection: 'row', alignItems: 'center' },
  readMoreText: { fontSize: 12, color: '#7a8f8f', fontWeight: 'bold', marginRight: 5 },
  centerLoading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#999' }
});