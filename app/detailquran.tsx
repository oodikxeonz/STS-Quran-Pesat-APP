import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Alert
} from 'react-native';
import { useLocalSearchParams, useRouter, useFocusEffect } from 'expo-router';
import { ArrowLeft, Play, Bookmark, Square, Volume2 } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Audio } from 'expo-av';

interface Verse {
  id: number;
  verse_number: number;
  text_uthmani: string;
  text_uthmani_tajweed?: string;
  words: {
    transliteration: { text: string };
  }[];
  audio?: { url: string };
  translations: { text: string }[];
}

interface Chapter {
  id: number;
  name_simple: string;
  name_arabic: string;
  verses_count: number;
  revelation_place: string;
  translated_name: { name: string };
}

export default function DetailQuran() {
  const { nomor } = useLocalSearchParams();
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [playingAyat, setPlayingAyat] = useState<number | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>([]);
  const [isFullPlaying, setIsFullPlaying] = useState(false);
  
  const [settings, setSettings] = useState({
    isModeQuran: false,
    isWarnaTajwid: true,
    isSuaraAktif: true,
  });

  useFocusEffect(
    useCallback(() => {
      const syncData = async () => {
        try {
          const sData = await AsyncStorage.getItem('quran_settings');
          if (sData) setSettings(JSON.parse(sData));
          
          const bData = await AsyncStorage.getItem('quran_bookmarks');
          if (bData) {
            const bookmarks = JSON.parse(bData);
            setBookmarkedIds(bookmarks.map((b: any) => b.id));
          }
        } catch (e) { console.error("Gagal sync data", e); }
      };
      syncData();
    }, [])
  );

  useEffect(() => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      interruptionModeAndroid: 1,
      interruptionModeIOS: 1,
    });
    loadData();
    return () => { if (sound) sound.unloadAsync(); };
  }, [nomor]);

  const loadData = async () => {
    try {
      setLoading(true);
      const id = nomor || 1;
      const resChapter = await fetch(`https://api.quran.com/api/v4/chapters/${id}?language=id`);
      const dataChapter = await resChapter.json();
      setChapter(dataChapter.chapter);

      const resVerses = await fetch(
        `https://api.quran.com/api/v4/verses/by_chapter/${id}?audio=7&translations=33&per_page=300&fields=text_uthmani,text_uthmani_tajweed&words=true`
      );
      const dataVerses = await resVerses.json();
      setVerses(dataVerses.verses);
    } catch (error) {
      Alert.alert("Error", "Gagal mengambil data.");
    } finally {
      setLoading(false);
    }
  };

  const toggleBookmark = async (verse: Verse) => {
    try {
      const bData = await AsyncStorage.getItem('quran_bookmarks');
      let bookmarks = bData ? JSON.parse(bData) : [];
      const isExist = bookmarks.find((b: any) => b.id === verse.id);
      if (isExist) {
        bookmarks = bookmarks.filter((b: any) => b.id !== verse.id);
      } else {
        bookmarks.push({
          id: verse.id,
          surahName: chapter?.name_simple,
          nomorSurah: chapter?.id,
          verseNumber: verse.verse_number,
          arabic: verse.text_uthmani
        });
      }
      await AsyncStorage.setItem('quran_bookmarks', JSON.stringify(bookmarks));
      setBookmarkedIds(bookmarks.map((b: any) => b.id));
    } catch (e) { Alert.alert("Error", "Gagal menyimpan bookmark"); }
  };

  // Fungsi Putar Audio dengan Logika Autoplay Berurutan
  const playAudio = async (index: number) => {
    if (!settings.isSuaraAktif || index >= verses.length) {
      setPlayingAyat(null);
      setIsFullPlaying(false);
      return;
    }

    const currentVerse = verses[index];
    const audioUrl = currentVerse.audio?.url;
    if (!audioUrl) return;

    try {
      if (sound) await sound.unloadAsync();
      
      setPlayingAyat(currentVerse.verse_number);
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: `https://audio.qurancdn.com/${audioUrl}` },
        { shouldPlay: true }
      );
      
      setSound(newSound);

      // Scroll ke ayat yang sedang diputar agar user tau posisi
      flatListRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.3 });

      newSound.setOnPlaybackStatusUpdate(async (status) => {
        if (status.isLoaded && status.didJustFinish) {
          // Cek jika mode full surah aktif, lanjut ke index berikutnya
          playAudio(index + 1); 
        }
      });
    } catch (e) {
      console.error(e);
      setPlayingAyat(null);
      setIsFullPlaying(false);
    }
  };

  const toggleFullSurah = async () => {
    if (isFullPlaying) {
      if (sound) await sound.stopAsync();
      setPlayingAyat(null);
      setIsFullPlaying(false);
    } else {
      setIsFullPlaying(true);
      playAudio(0); // Mulai dari ayat pertama (index 0)
    }
  };

  async function handleSingleAudio(verseNumber: number, audioUrl?: string) {
    if (!settings.isSuaraAktif || !audioUrl) return;
    setIsFullPlaying(false); // Matikan mode full surah jika user klik manual ayat tertentu
    
    try {
      if (playingAyat === verseNumber && sound) {
        await sound.stopAsync();
        setPlayingAyat(null);
        return;
      }
      if (sound) await sound.unloadAsync();
      setPlayingAyat(verseNumber);
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: `https://audio.qurancdn.com/${audioUrl}` },
        { shouldPlay: true }
      );
      setSound(newSound);
      newSound.setOnPlaybackStatusUpdate((s) => { if (s.isLoaded && s.didJustFinish) setPlayingAyat(null); });
    } catch (e) { setPlayingAyat(null); }
  }

  const TajwidParser = ({ html }: { html: string }) => {
    if (!settings.isWarnaTajwid) return <Text style={styles.teksArab}>{html.replace(/<[^>]*>?/gm, '')}</Text>;
    const parts = html.split(/(<span style="color:#[0-9a-fA-F]{6}">.*?<\/span>)/g);
    return (
      <Text style={styles.teksArab}>
        {parts.map((part, index) => {
          const match = part.match(/<span style="color:(#[0-9a-fA-F]{6})">(.*?)<\/span>/);
          if (match) return <Text key={index} style={{ color: match[1] }}>{match[2]}</Text>;
          return <Text key={index}>{part.replace(/<[^>]*>?/gm, '')}</Text>;
        })}
      </Text>
    );
  };

  const renderVerseItem = ({ item, index }: { item: Verse; index: number }) => {
    const isPlaying = playingAyat === item.verse_number;
    const isBookmarked = bookmarkedIds.includes(item.id);
    const latinText = item.words.map(w => w.transliteration?.text).filter(Boolean).join(' ');

    return (
      <View style={[styles.ayatContainer, isPlaying && styles.activeAyat]}>
        <View style={styles.ayatHeader}>
          <View style={styles.ayatNumberBadge}><Text style={styles.ayatNumberText}>{item.verse_number}</Text></View>
          <View style={styles.ayatActions}>
            <TouchableOpacity onPress={() => handleSingleAudio(item.verse_number, item.audio?.url)} style={{ marginRight: 20 }}>
              {isPlaying ? <Square size={24} color="#5f7171" fill="#5f7171" /> : <Play size={24} color="#5f7171" />}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => toggleBookmark(item)}>
              <Bookmark size={24} color="#5f7171" fill={isBookmarked ? "#5f7171" : "transparent"} />
            </TouchableOpacity>
          </View>
        </View>

        <TajwidParser html={item.text_uthmani_tajweed || item.text_uthmani} />

        {!settings.isModeQuran && (
          <View style={styles.translateWrapper}>
            <Text style={styles.teksLatin}>{latinText}</Text>
            <Text style={styles.teksTerjemahan}>{item.translations[0]?.text.replace(/<[^>]*>?/gm, '')}</Text>
          </View>
        )}
      </View>
    );
  };

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#5f7171" /></View>;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER STATIS (Tidak ikut scroll) */}
      <View style={styles.stickyHeader}>
        <View style={styles.appBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <ArrowLeft color="#5f7171" size={26} />
          </TouchableOpacity>
          <View style={styles.titleWrapper}>
            <Text style={styles.surahTitle}>{chapter?.name_simple}</Text>
            <Text style={styles.surahSubTitle}>{chapter?.translated_name.name} • {chapter?.verses_count} Ayat</Text>
          </View>
          <Text style={styles.headerArab}>{chapter?.name_arabic}</Text>
        </View>

        <View style={styles.controlsArea}>
          <TouchableOpacity 
            style={[styles.fullAudioButton, isFullPlaying && { backgroundColor: '#e57373' }]} 
            onPress={toggleFullSurah}
          >
              <Volume2 size={20} color="#fff" style={{marginRight: 8}} />
              <Text style={styles.fullAudioText}>
                {isFullPlaying ? "Berhenti" : "Putar Full Surah"}
              </Text>
          </TouchableOpacity>

          {/* Preview Bismillah dengan background cream lebih gelap */}
          {chapter && chapter.id !== 1 && chapter.id !== 9 && (
            <View style={styles.bismillahWrapper}>
              <Text style={styles.bismillahText}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</Text>
            </View>
          )}
        </View>
      </View>

      <FlatList 
        ref={flatListRef}
        data={verses} 
        keyExtractor={(item) => item.id.toString()} 
        renderItem={renderVerseItem} 
        contentContainerStyle={styles.listContent} 
        showsVerticalScrollIndicator={false}
        onScrollToIndexFailed={() => {}}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff7e8' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  // Header Statis
  stickyHeader: {
    backgroundColor: '#fff7e8',
    zIndex: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1ede2'
  },
  appBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingTop: 40, 
    paddingHorizontal: 15, 
    paddingBottom: 15, 
  },
  backButton: { padding: 5 },
  titleWrapper: { flex: 1, marginLeft: 10 },
  surahTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  surahSubTitle: { fontSize: 13, color: '#888' },
  headerArab: { fontSize: 22, color: '#5f7171', fontWeight: 'bold' },
  
  controlsArea: { paddingHorizontal: 20, paddingBottom: 15 },
  fullAudioButton: {
    backgroundColor: '#7a8f8f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 10
  },
  fullAudioText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

  bismillahWrapper: { 
    backgroundColor: '#f1ede2', // Cream agak gelap dikit
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 5
  },
  bismillahText: { fontSize: 26, color: '#333', fontFamily: 'serif' },

  listContent: { paddingBottom: 30 },
  ayatContainer: { 
    paddingHorizontal: 20, 
    paddingVertical: 25, 
    borderBottomWidth: 1, 
    borderBottomColor: '#f1ede2' 
  },
  activeAyat: { backgroundColor: 'rgba(122, 143, 143, 0.05)' },
  ayatHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  ayatNumberBadge: { 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    backgroundColor: '#7a8f8f', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  ayatNumberText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  ayatActions: { flexDirection: 'row', alignItems: 'center' },
  
  teksArab: { 
    fontSize: 28, 
    color: '#333', 
    textAlign: 'right', 
    lineHeight: 52 
  },
  translateWrapper: { marginTop: 15 },
  teksLatin: { 
    fontSize: 15, 
    color: '#7a8f8f', 
    fontStyle: 'italic', 
    marginBottom: 8, 
    lineHeight: 22 
  },
  teksTerjemahan: { 
    fontSize: 15, 
    color: '#444', 
    lineHeight: 24 
  },
});