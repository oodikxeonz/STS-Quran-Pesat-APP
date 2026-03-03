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
  StatusBar
} from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, Bookmark, Settings, Search } from 'lucide-react-native';

interface Surah {
  id: number;
  name_simple: string;
  name_arabic: string;
  verses_count: number;
  revelation_place: string;
  translated_name: {
    name: string;
  };
}

export default function AlQuran() {
  const router = useRouter();
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // Mengambil daftar surah dari Quran.com v4
    fetch('https://api.quran.com/api/v4/chapters?language=id')
      .then((res) => res.json())
      .then((data) => {
        setSurahs(data.chapters);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredSurah = surahs.filter((s) =>
    s.name_simple.toLowerCase().includes(search.toLowerCase())
  );

  const renderSurahItem = ({ item }: { item: Surah }) => (
    <TouchableOpacity 
      style={styles.surahCard} 
      onPress={() => router.push({
        pathname: '/detailquran',
        params: { nomor: item.id }
      })}
    >
      <View style={styles.leftSection}>
        <View style={styles.numberWrapper}>
          <View style={styles.numberFrame}>
             <Text style={styles.nomorText}>{item.id}</Text>
          </View>
        </View>
        <View style={styles.infoWrapper}>
          <Text style={styles.namaLatin}>{item.name_simple}</Text>
          <Text style={styles.subInfo}>
            {item.translated_name.name} • {item.verses_count} Ayat
          </Text>
        </View>
      </View>
      <View style={styles.rightSection}>
        <Text style={styles.namaArab}>{item.name_arabic}</Text>
        <Text style={styles.tempatTurun}>
          {item.revelation_place.charAt(0).toUpperCase() + item.revelation_place.slice(1)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <BookOpen color="#5f7171" size={28} />
          <Text style={styles.headerText}>Al-Quran</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/bookmark')}>
            <Bookmark color="#5f7171" size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/pengaturanalquran')}>
            <Settings color="#5f7171" size={24} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search color="#9fb1b1" size={20} style={styles.searchIcon} />
          <TextInput
            placeholder="Cari surah..."
            style={styles.searchInput}
            placeholderTextColor="#9fb1b1"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#5f7171" />
        </View>
      ) : (
        <FlatList
          data={filteredSurah}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderSurahItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7e8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 45,
    paddingBottom: 10,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconBtn: {
    marginLeft: 15,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginVertical: 15,
  },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 15,
    height: 50,
    alignItems: 'center',
    paddingHorizontal: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  surahCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  numberWrapper: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberFrame: {
    width: 35,
    height: 35,
    borderWidth: 1.5,
    borderColor: '#d4af37',
    borderRadius: 8,
    transform: [{ rotate: '45deg' }],
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  nomorText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#5f7171',
    transform: [{ rotate: '-45deg' }],
  },
  infoWrapper: {
    marginLeft: 15,
  },
  namaLatin: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  subInfo: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  namaArab: {
    fontSize: 20,
    color: '#5f7171',
    fontWeight: 'bold',
  },
  tempatTurun: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});