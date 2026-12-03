import React, { useState } from 'react';
import { SafeAreaView, Text, Button, View, StyleSheet, TextInput } from 'react-native';
import { NativeModules } from 'react-native';
const { NativeBridge } = NativeModules;

export default function App() {
  const [url, setUrl] = useState('http://192.168.1.1/login');
  const [res, setRes] = useState('---');
  const callBridge = async () => {
    try {
      const msg = await NativeBridge.runHybridTask(url);
      setRes(msg);
    } catch (e) { setRes('Error: ' + e.message); }
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>MikroTik Hybrid Pro</Text>
      <Text style={styles.subtitle}>JS + C++ + Python</Text>
      <TextInput style={styles.input} value={url} onChangeText={setUrl} />
      <Button title="بدء الفحص (C++ & Python)" onPress={callBridge} color="#00BFA5" />
      <Text style={styles.result}>{res}</Text>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#121212', justifyContent: 'center' },
  title: { fontSize: 28, color: '#00BFA5', textAlign: 'center', fontWeight: 'bold' },
  subtitle: { fontSize: 16, color: '#aaa', textAlign: 'center', marginBottom: 30 },
  input: { backgroundColor: '#222', color: '#fff', padding: 10, borderRadius: 8, marginBottom: 20 },
  result: { color: '#4CAF50', marginTop: 20, fontFamily: 'monospace', fontSize: 16, textAlign: 'center' },
});
