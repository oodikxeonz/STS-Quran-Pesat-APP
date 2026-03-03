import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Alert
} from 'react-native';
import { ChevronLeft, RotateCcw, Search, Star } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DoaHarian() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [doaList, setDoaList] = useState<any[]>([]);
  const [filteredDoa, setFilteredDoa] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState('Semua');

  useEffect(() => {
    fetchDoa();
    loadFavorites(); // Load data favorit pas pertama buka
  }, []);

  useEffect(() => {
    applyFilter(doaList, search, activeTab);
  }, [search, activeTab, favorites]);

  const fetchDoa = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://open-api.my.id/api/doa');
      const data = await response.json();
      setDoaList(data);
      applyFilter(data, search, activeTab);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadFavorites = async () => {
    try {
      const saved = await AsyncStorage.getItem('favorites_doa');
      if (saved) setFavorites(JSON.parse(saved));
    } catch (e) {
      console.error(e);
    }
  };

  const applyFilter = (data: any[], searchText: string, tab: string) => {
    let result = data;
    if (tab === 'Favorit') {
      result = result.filter(item => favorites.includes(item.id.toString()));
    }
    if (searchText) {
      result = result.filter((item: any) =>
        item.judul.toLowerCase().includes(searchText.toLowerCase())
      );
    }
    setFilteredDoa(result);
  };

  const toggleFavorite = async (item: any) => {
    const id = item.id.toString();
    try {
      let newFavorites = [...favorites];
      if (newFavorites.includes(id)) {
        // PROSES HAPUS
        newFavorites = newFavorites.filter(favId => favId !== id);
        Alert.alert("Favorit", `"${item.judul}" dihapus dari favorit`);
      } else {
        // PROSES TAMBAH
        newFavorites.push(id);
        Alert.alert("Favorit", `"${item.judul}" ditambahkan ke favorit`);
      }
      setFavorites(newFavorites);
      await AsyncStorage.setItem('favorites_doa', JSON.stringify(newFavorites));
    } catch (e) {
      console.error(e);
    }
  };

  const renderItem = ({ item }: any) => {
    const isFav = favorites.includes(item.id.toString());
    
    return (
      <TouchableOpacity 
        activeOpacity={0.7}
        onPress={() => router.push({ pathname: '/doadetail', params: { id: item.id } })}
        style={styles.cardDoa}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.judulDoa}>{item.judul}</Text>
          <TouchableOpacity 
            onPress={() => toggleFavorite(item)} // Kirim seluruh item buat ambil judulnya
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Star 
              size={22} 
              color={isFav ? "#FFD700" : "#7a8f8f"} 
              fill={isFav ? "#FFD700" : "transparent"} 
            />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.arabText}>{item.arab}</Text>
        <Text style={styles.artiText} numberOfLines={2}>{item.terjemah}</Text>
        
        <View style={styles.badgeIndex}>
          <Text style={styles.indexText}>#{item.id}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff7e8" />
      
      <View style={styles.appBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#7a8f8f" />
        </TouchableOpacity>
        <Text style={styles.titlePage}>Doa Harian</Text>
        <TouchableOpacity onPress={fetchDoa}>
          <RotateCcw size={24} color="#7a8f8f" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color="#7a8f8f" style={styles.searchIcon} />
          <TextInput
            placeholder="Cari judul, arti, latin..."
            placeholderTextColor="#999"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.filterRow}>
          <TouchableOpacity 
            onPress={() => setActiveTab('Semua')}
            style={[styles.filterBtn, activeTab === 'Semua' && styles.activeFilter]}
          >
            <Text style={activeTab === 'Semua' ? styles.activeFilterText : styles.filterText}>Semua</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={() => setActiveTab('Favorit')}
            style={[styles.filterBtn, activeTab === 'Favorit' && styles.activeFilter]}
          >
            <Text style={activeTab === 'Favorit' ? styles.activeFilterText : styles.filterText}>
              Favorit ({favorites.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#7a8f8f" />
        </View>
      ) : (
        <FlatList
          data={filteredDoa}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Tidak ada doa ditemukan</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff7e8' },
  appBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 25,
  },
  titlePage: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  searchContainer: { paddingHorizontal: 20, marginTop: 10 },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
    borderWidth: 1,
    borderColor: '#e0d8c8',
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },
  filterRow: { flexDirection: 'row', marginTop: 15, marginBottom: 10 },
  filterBtn: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#7a8f8f',
  },
  activeFilter: { backgroundColor: '#7a8f8f' },
  activeFilterText: { color: '#fff', fontWeight: '600' },
  filterText: { color: '#7a8f8f', fontWeight: '600' },
  listContent: { paddingHorizontal: 20, paddingBottom: 20 },
  cardDoa: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  judulDoa: { fontSize: 16, fontWeight: 'bold', color: '#333', flex: 1, marginRight: 10 },
  arabText: {
    fontSize: 22,
    textAlign: 'right',
    color: '#333',
    marginVertical: 10,
    lineHeight: 38,
  },
  artiText: { fontSize: 13, color: '#666', lineHeight: 18 },
  badgeIndex: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
  },
  indexText: { fontSize: 12, color: '#999', fontWeight: 'bold' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  emptyText: { color: '#999', fontSize: 14 }
});