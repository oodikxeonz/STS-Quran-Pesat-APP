import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { ChevronLeft, Send, Trash2, Sparkles } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import Markdown from 'react-native-markdown-display';

export default function IslamicAIScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const TOGETHER_API_KEY = "tgp_v1_vDjlv1dhu0ls34rsWmxNOGm36_eMCmdEWc723uYn9RU";
  const MODEL = "meta-llama/Llama-3.3-70B-Instruct-Turbo";

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      const response = await fetch("https://api.together.xyz/v1/chat/completions", {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${TOGETHER_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            { 
              role: "system", 
              content: "Kamu adalah Asisten Islami AI. Berikan jawaban yang santun, sejuk, dan akurat berdasarkan syariat Islam." 
            },
            { role: "user", content: text }
          ],
        }),
      });

      const data = await response.json();
      const aiResponse = data.choices[0].message.content;
      
      setMessages((prev) => [...prev, { role: 'ai', content: aiResponse }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'ai', content: 'Maaf, terjadi kesalahan koneksi. Silakan coba lagi.' }]);
    } finally {
      setLoading(false);
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  const handleClearChat = () => {
    Alert.alert(
      "Hapus riwayat",
      "Semua percakapan akan dihapus. Lanjutkan?",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Hapus", 
          style: "destructive", 
          onPress: () => setMessages([]) 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff7e8" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={24} color="#7a8f8f" strokeWidth={2.5} />
          </TouchableOpacity>
          <View style={styles.headerIconContainer}>
            <Sparkles size={18} color="#fff" fill="#fff" />
          </View>
          <View>
            <Text style={styles.headerTitle}>Asisten Islami AI</Text>
            <Text style={styles.headerSubtitle}>Fokus tanya jawab seputar Islam</Text>
          </View>
        </View>
        <TouchableOpacity onPress={handleClearChat}>
          <Trash2 size={22} color="#7a8f8f" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        style={{ flex: 1 }}
      >
        <ScrollView 
          ref={scrollViewRef}
          style={styles.chatContainer}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Welcome Card: PERMANEN */}
          <View style={styles.initialAiCard}>
            <View style={styles.aiBadge}>
               <Sparkles size={14} color="#7a8f8f" fill="#7a8f8f" />
               <Text style={styles.aiBadgeText}>Asisten AI</Text>
            </View>
            <Text style={styles.aiWelcomeText}>
              Assalamualaikum! Saya siap bantu pertanyaan seputar Islam: Al-Quran, hadits, fiqih, doa, dan sejarah Islam.
            </Text>
          </View>

          {/* Contoh Pertanyaan: HILANG saat ada chat */}
          {messages.length === 0 && (
            <View>
              <Text style={styles.sectionTitle}>Contoh pertanyaan:</Text>
              {[
                'Apa amalan terbaik setelah shalat wajib?',
                'Jelaskan perbedaan zakat fitrah dan zakat maal',
                'Doa ketika merasa gelisah'
              ].map((q, i) => (
                <TouchableOpacity key={i} style={styles.suggestionBox} onPress={() => sendMessage(q)}>
                  <Text style={styles.suggestionText}>{q}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Chat Messages */}
          {messages.map((msg, index) => (
            <View key={index} style={[styles.messageWrapper, msg.role === 'user' ? styles.userWrapper : styles.aiWrapper]}>
              <View style={[styles.bubble, msg.role === 'user' ? styles.userBubble : styles.aiBubble]}>
                {msg.role === 'ai' && (
                   <View style={styles.aiBadge}>
                    <Sparkles size={14} color="#7a8f8f" fill="#7a8f8f" />
                    <Text style={styles.aiBadgeText}>Asisten AI</Text>
                  </View>
                )}
                <Markdown style={{ body: msg.role === 'user' ? styles.userText : styles.aiText }}>
                  {msg.content}
                </Markdown>
              </View>
            </View>
          ))}
          {loading && <ActivityIndicator color="#7a8f8f" style={{ marginTop: 10 }} />}
        </ScrollView>

        {/* INPUT FIELD */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Tanyakan seputar Islam..."
              placeholderTextColor="#999"
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
            <TouchableOpacity 
              style={[styles.sendButton, { opacity: inputText.trim() ? 1 : 0.5 }]} 
              onPress={() => sendMessage(inputText)}
              disabled={loading}
            >
              <Send size={20} color="#fff" strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff7e8' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 16, 
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e8e0cf',
    marginTop: Platform.OS === 'android' ? 30 : 0, 
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerIconContainer: { 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    backgroundColor: '#7a8f8f', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: '#333' },
  headerSubtitle: { fontSize: 12, color: '#888' },
  chatContainer: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#666', marginBottom: 10 },
  suggestionBox: { 
    backgroundColor: '#fff', 
    padding: 12, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: '#e8e0cf', 
    marginBottom: 8 
  },
  suggestionText: { color: '#444', fontSize: 14 },
  initialAiCard: { 
    backgroundColor: '#fff', 
    padding: 16, 
    borderRadius: 15, 
    marginBottom: 15, 
    borderWidth: 1,
    borderColor: '#e8e0cf',
  },
  aiBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 },
  aiBadgeText: { fontSize: 14, fontWeight: 'bold', color: '#7a8f8f' },
  aiWelcomeText: { fontSize: 15, color: '#444', lineHeight: 22 },
  messageWrapper: { marginBottom: 12, width: '100%' },
  userWrapper: { alignItems: 'flex-end' },
  aiWrapper: { alignItems: 'flex-start' },
  bubble: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 15, maxWidth: '85%' },
  userBubble: { backgroundColor: '#7a8f8f' },
  aiBubble: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e8e0cf' },
  userText: { color: '#fff', fontSize: 15 },
  aiText: { color: '#333', fontSize: 15 },
  inputContainer: { 
    paddingHorizontal: 16, 
    paddingTop: 8, 
    paddingBottom: Platform.OS === 'ios' ? 30 : 30, 
    backgroundColor: '#fff7e8', // Sesuai permintaan
    borderTopWidth: 0.5,
    borderTopColor: '#e8e0cf',
    marginBottom: Platform.OS === 'android' ? 52 : 0,
  },
  inputWrapper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    borderRadius: 25, 
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#e8e0cf'
  },
  input: { flex: 1, fontSize: 15, color: '#333', maxHeight: 100 },
  sendButton: { 
    width: 38, 
    height: 38, 
    borderRadius: 19, 
    backgroundColor: '#7a8f8f', 
    justifyContent: 'center', 
    alignItems: 'center',
  }
});