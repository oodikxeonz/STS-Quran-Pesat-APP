import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  TouchableWithoutFeedback,
  Animated, // Tambahkan Animated
  Dimensions,
} from 'react-native';
import { ChevronLeft, Search, RotateCcw, Copy, Share2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { height } = Dimensions.get('window');

interface AsmaulHusna {
  urutan: number;
  latin: string;
  arab: string;
  arti: string;
}

export default function AsmaulHusnaScreen() {
  const router = useRouter();
  const [data, setData] = useState<AsmaulHusna[]>([]);
  const [filteredData, setFilteredData] = useState<AsmaulHusna[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [selectedItem, setSelectedItem] = useState<AsmaulHusna | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Ref untuk Animasi
  const slideAnim = useRef(new Animated.Value(height)).current; // Mulai dari luar layar bawah
  const fadeAnim = useRef(new Animated.Value(0)).current;      // Mulai dari transparan

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://asmaul-husna-api.vercel.app/api/all');
      const json = await response.json();
      setData(json.data);
      setFilteredData(json.data);
    } catch (error) {
      console.error("Error fetching:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Fungsi menjalankan animasi masuk
  const openPopup = (item: AsmaulHusna) => {
    setSelectedItem(item);
    setModalVisible(true);
    
    // Jalankan animasi paralel
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0, // Naik ke posisi asli
        duration: 400,
        useNativeDriver: true,
      })
    ]).start();
  };

  // Fungsi menjalankan animasi keluar
  const closePopup = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: height, // Turun ke bawah layar
        duration: 300,
        useNativeDriver: true,
      })
    ]).start(() => {
      setModalVisible(false);
    });
  };

  const handleSearch = (text: string) => {
    setSearch(text);
    if (text) {
      const newData = data.filter((item) => {
        const itemData = `${item.latin.toUpperCase()} ${item.arti.toUpperCase()}`;
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredData(newData);
    } else {
      setFilteredData(data);
    }
  };

  const renderItem = ({ item }: { item: AsmaulHusna }) => (
    <TouchableOpacity 
      activeOpacity={0.7} 
      style={styles.card} 
      onPress={() => openPopup(item)}
    >
      <Text style={styles.cardNumber}>{item.urutan}</Text>
      <Text style={styles.cardArabic}>{item.arab}</Text>
      <View style={styles.cardTextContent}>
        <Text style={styles.cardLatin} numberOfLines={1}>{item.latin}</Text>
        <Text style={styles.cardTranslation} numberOfLines={2}>
          {item.arti}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff7e8' }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={24} color="#7a8f8f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Asmaul Husna</Text>
          <TouchableOpacity onPress={fetchData} style={styles.refreshButton}>
            <RotateCcw size={22} color="#7a8f8f" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Search size={20} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Cari arab, latin, arti..."
              value={search}
              onChangeText={handleSearch}
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#7a8f8f" />
          </View>
        ) : (
          <FlatList
            data={filteredData}
            renderItem={renderItem}
            keyExtractor={(item, idx) => `asma-${item.urutan}-${idx}`}
            numColumns={3}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>

      <Modal
        transparent={true}
        visible={modalVisible}
        statusBarTranslucent={true}
        onRequestClose={closePopup}
      >
        <View style={styles.modalFullContainer}>
          {/* Background Hitam yang FADE */}
          <Animated.View 
            style={[
                styles.modalOverlay, 
                { opacity: fadeAnim }
            ]} 
          >
            <TouchableWithoutFeedback onPress={closePopup}>
              <View style={{ flex: 1 }} />
            </TouchableWithoutFeedback>
          </Animated.View>

          {/* Kotak Putih yang SLIDE */}
          <Animated.View 
            style={[
              styles.modalContent,
              { transform: [{ translateY: slideAnim }] }
            ]}
          >
            <View style={styles.handleBar} />
            
            {selectedItem && (
              <View style={styles.modalBody}>
                <Text style={styles.modalNumber}>{selectedItem.urutan}</Text>
                
                <View style={styles.modalMainRow}>
                    <View style={styles.modalTextInfo}>
                      <Text style={styles.modalLatin}>{selectedItem.latin}</Text>
                      <Text style={styles.modalArti}>{selectedItem.arti}</Text>
                    </View>
                    <Text style={styles.modalArab}>{selectedItem.arab}</Text>
                </View>

                <View style={styles.modalActionRow}>
                  <TouchableOpacity style={styles.btnCopy}>
                    <Copy size={20} color="#333" />
                    <Text style={styles.btnTextCopy}>Copy</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={styles.btnShare}>
                    <Share2 size={20} color="#fff" />
                    <Text style={styles.btnTextShare}>Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 45, paddingBottom: 10 },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  refreshButton: { padding: 5 },
  searchSection: { paddingHorizontal: 20, marginVertical: 10 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: 'rgba(215, 213, 202, 0.6)', paddingHorizontal: 12, height: 45 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },
  listContainer: { paddingHorizontal: 15, paddingBottom: 20 },
  row: { justifyContent: 'space-between' },
  card: { 
    backgroundColor: '#FFF', 
    width: '31%', 
    aspectRatio: 0.78, 
    borderRadius: 12, 
    padding: 10, 
    marginBottom: 12, 
    borderWidth: 1, 
    borderColor: 'rgba(215, 213, 202, 0.5)', 
  },
  cardNumber: { fontSize: 9, color: '#AAA', fontWeight: '700', marginBottom: 2 },
  cardArabic: { fontSize: 18, textAlign: 'right', color: '#333', fontWeight: 'bold', marginBottom: 10 },
  cardTextContent: { marginTop: 'auto' },
  cardLatin: { fontSize: 11, fontWeight: '700', color: '#333' },
  cardTranslation: { fontSize: 9, color: '#666', marginTop: 2, lineHeight: 11 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  // MODAL STYLES
  modalFullContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalOverlay: { 
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: { 
    backgroundColor: '#FFF', 
    borderTopLeftRadius: 25, 
    borderTopRightRadius: 25, 
    paddingHorizontal: 25, 
    paddingBottom: 50,
    minHeight: 320,
    elevation: 25,
  },
  handleBar: { 
    width: 40, 
    height: 4, 
    backgroundColor: '#DDD', 
    borderRadius: 2, 
    alignSelf: 'center', 
    marginTop: 12, 
    marginBottom: 20 
  },
  modalBody: { marginTop: 10 },
  modalNumber: { fontSize: 14, fontWeight: '700', color: '#666', marginBottom: 10 },
  modalMainRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 35 
  },
  modalTextInfo: { flex: 1 },
  modalLatin: { fontSize: 24, fontWeight: 'bold', color: '#1a2b2b', marginBottom: 8 },
  modalArti: { fontSize: 16, color: '#666' },
  modalArab: { fontSize: 42, fontWeight: 'bold', color: '#1a2b2b' },
  modalActionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  btnCopy: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderWidth: 1, 
    borderColor: '#DDD', 
    borderRadius: 12, 
    height: 55, 
    width: '46%' 
  },
  btnTextCopy: { marginLeft: 10, fontSize: 16, fontWeight: '600', color: '#333' },
  btnShare: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#7a8f8f', 
    borderRadius: 12, 
    height: 55, 
    width: '46%' 
  },
  btnTextShare: { marginLeft: 10, fontSize: 16, fontWeight: '600', color: '#fff' },
});