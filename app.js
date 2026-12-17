
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, SafeAreaView
} from 'react-native';

export default function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  function sendMessage() {
    if (!message.trim()) return;
    setMessages([...messages, { text: message, user: true }]);
    setMessage('');
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>XEN AI</Text>
        <Text style={styles.subtitle}>PERSONAL AI ASSISTANT</Text>
      </View>

      <ScrollView style={styles.chat}>
        {messages.length === 0 && (
          <View style={styles.welcome}>
            <Text style={styles.title}>Bonjour 👋</Text>
            <Text style={styles.description}>
              Je suis XEN AI. Comment puis-je t'aider ?
            </Text>
          </View>
        )}

        {messages.map((item, index) => (
          <View key={index} style={styles.bubble}>
            <Text style={styles.message}>{item.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Écris à XEN AI..."
          placeholderTextColor="#999"
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.button} onPress={sendMessage}>
          <Text style={styles.buttonText}>➤</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090711' },
  header: { padding: 25, borderBottomWidth: 1, borderColor: '#30204A' },
  logo: { color: '#A875FF', fontSize: 30, fontWeight: 'bold' },
  subtitle: { color: '#888', fontSize: 10, letterSpacing: 3 },
  chat: { flex: 1, padding: 20 },
  welcome: { marginTop: 100, alignItems: 'center' },
  title: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  description: { color: '#AAA', marginTop: 12 },
  bubble: {
    backgroundColor: '#39245B', padding: 15,
    borderRadius: 16, marginVertical: 6, alignSelf: 'flex-end'
  },
  message: { color: 'white', fontSize: 15 },
  inputArea: {
    flexDirection: 'row', padding: 15,
    borderTopWidth: 1, borderColor: '#30204A'
  },
  input: {
    flex: 1, backgroundColor: '#1C1728',
    color: 'white', padding: 14, borderRadius: 14
  },
  button: {
    backgroundColor: '#8B50E8', marginLeft: 10,
    width: 48, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center'
  },
  buttonText: { color: 'white', fontSize: 22 }
});
