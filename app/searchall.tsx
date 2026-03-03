import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { ArrowLeft, Search, Sparkles } from 'lucide-react-native';
import { useRouter } from 'expo-router';

// Interface untuk menyatukan semua jenis data
interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  type: 'menu' | 'qs' | 'doa' | 'hadits' | 'dzikir' | 'asma';
  route: string;
  params?: any;
}

export default function SearchAllScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [allData, setAllData] = useState<SearchResult[]>([]);

  // 1. Fetch Semua Data dari API rill saat komponen di-mount
  useEffect(() => {
    fetchAllRillData();
  }, []);

  const fetchAllRillData = async () => {
    setLoading(true);
    try {
      // Menyiapkan Menu Statis dari RootLayout
      const staticMenus: SearchResult[] = [
        { id: 'm1', title: 'Asmaul Husna', subtitle: 'Kumpulan Asmaul Husna', type: 'menu', route: '/asmaulhusna' },
        { id: 'm2', title: 'Doa Harian', subtitle: 'Kumpulan Doa Harian', type: 'menu', route: '/doa' },
        { id: 'm3', title: 'Hadits', subtitle: 'Kumpulan Hadits', type: 'menu', route: '/hadist' },
        { id: 'm4', title: 'Asisten Islami AI', subtitle: 'Tanya jawab seputar Islam', type: 'menu', route: '/ai' },
        { id: 'm5', title: 'Kiblat', subtitle: 'Arah Kiblat', type: 'menu', route: '/kiblat' },
        { id: 'm6', title: 'Zakat', subtitle: 'Kalkulator Zakat', type: 'menu', route: '/zakatkal' },
        { id: 'm7', title: 'Pengaturan', subtitle: 'Pengaturan Aplikasi', type: 'menu', route: '/pengaturanalquran' },
        { id: 'm8', title: 'Kalender Hijriah', subtitle: 'Kalender Islam', type: 'menu', route: '/kalenderhij' },
        { id: 'm9', title: 'Kajian Online', subtitle: 'Jadwal Kajian Islam', type: 'menu', route: '/kajianon' },
        { id: 'm10', title: 'Artikel', subtitle: 'Artikel Islam', type: 'menu', route: '/artikel' },
        { id: 'm11', title: 'Bookmark Alquran', subtitle: 'Bookmark Alquran', type: 'menu', route: '/bookmark' },
        { id: 'm12', title: 'Bookmark Hadits', subtitle: 'Bookmark Hadits', type: 'menu', route: '/bookmarkhadist' },
        { id: 'm13', title: 'Bookmark Dzikir', subtitle: 'Bookmark Dzikir', type: 'menu', route: '/bookmarkdzikir' },
         { id: 'm14', title: 'Privasi', subtitle: 'Kebijakan Privasi', type: 'menu', route: '/privasi' },
         { id: 'm15', title: 'Dukung Aplikasi', subtitle: 'Dukung Pengembangan Aplikasi', type: 'menu', route: '/donet' },
         { id: 'm16', title: 'Bantuan & FAQ', subtitle: 'Bantuan dan FAQ Aplikasi', type: 'menu', route: '/bantuan' },
         { id: 'm17', title: 'Notifikasi', subtitle: 'Notifikasi', type: 'menu', route: '/notif' },
         { id: 'm18', title: 'Pengaturan Al-Quran', subtitle: 'Pengaturan Al-Quran', type: 'menu', route: '/pengaturanalquran' },

      ];

      // Fetch API Paralel biar cepat
      const [resQuran, resDoa, resHadits, resAsma] = await Promise.all([
        fetch('https://api.quran.com/api/v4/chapters?language=id').then(res => res.json()),
        fetch('https://open-api.my.id/api/doa').then(res => res.json()),
        fetch('https://muslim-api-three.vercel.app/v1/hadits').then(res => res.json()),
        fetch('https://asmaul-husna-api.vercel.app/api/all').then(res => res.json()),
      ]);

      // Map Data Quran
      const quranData: SearchResult[] = resQuran.chapters.map((item: any) => ({
        id: `qs-${item.id}`,
        title: `${item.id}. ${item.name_simple}`,
        subtitle: `${item.translated_name.name} • ${item.verses_count} ayat`,
        type: 'qs',
        route: '/detailquran',
        params: { id: item.id }
      }));

      // Map Data Doa
      const doaData: SearchResult[] = resDoa.map((item: any) => ({
        id: `doa-${item.id}`,
        title: item.judul,
        subtitle: 'Doa Harian',
        type: 'doa',
        route: '/doadetail',
        params: { id: item.id }
      }));

      // Map Data Hadits
      const haditsData: SearchResult[] = resHadits.data.map((item: any, index: number) => ({
        id: `hdt-${index}`,
        title: item.judul || `Hadits No. ${item.no}`,
        subtitle: 'Kumpulan Hadits',
        type: 'hadits',
        route: '/detailhadist',
        params: { no: item.no }
      }));

      // Map Data Asmaul Husna
      const asmaData: SearchResult[] = resAsma.data.map((item: any) => ({
        id: `asma-${item.urutan}`,
        title: item.latin,
        subtitle: `Arti: ${item.arti}`,
        type: 'asma',
        route: '/asmaulhusna',
      }));

      setAllData([...staticMenus, ...quranData, ...doaData, ...haditsData, ...asmaData]);
    } catch (error) {
      console.error("Gagal mengambil data rill:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. Logika Filter
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return allData.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, allData]);

  const renderItem = ({ item }: { item: SearchResult }) => (
    <TouchableOpacity 
      style={styles.itemRow}
      onPress={() => router.push({ pathname: item.route as any, params: item.params })}
    >
      <View style={styles.iconCircle}>
        <Text style={styles.iconText}>{item.type === 'qs' ? 'QS' : '✨'}</Text>
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff7e8" />
      
      {/* HEADER SEARCH - Persis Gambar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#7a8f8f" />
        </TouchableOpacity>
        
        <View style={styles.searchBarContainer}>
          <Search size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            placeholder="Cari surat, doa, artikel, menu..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
        </View>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color="#7a8f8f" />
          <Text style={{ marginTop: 10, color: '#7a8f8f' }}>Menyiapkan data...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            searchQuery.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  Ketik kata kunci untuk mencari surah, doa, artikel, hadits, dan menu.
                </Text>
              </View>
            ) : (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>Tidak ditemukan hasil untuk "{searchQuery}"</Text>
              </View>
            )
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff7e8' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: Platform.OS === 'android' ? 30 : 0,
  },
  backButton: { marginRight: 12 },
  searchBarContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e8e0cf',
    paddingHorizontal: 12,
    height: 48,
  },
  searchIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 16, color: '#333' },
  listContainer: { paddingBottom: 20 },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f0e6d2',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#eef2f2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  iconText: { fontSize: 12, fontWeight: 'bold', color: '#7a8f8f' },
  itemContent: { flex: 1 },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  itemSubtitle: { fontSize: 12, color: '#888', marginTop: 2 },
  emptyContainer: { padding: 40, alignItems: 'center' },
  emptyText: { textAlign: 'center', color: '#999', fontSize: 15, lineHeight: 22 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});