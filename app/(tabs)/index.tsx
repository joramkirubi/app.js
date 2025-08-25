import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";

export default function HomeScreen() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState<string | null>(null);

  const handleSend = async () => {
    if (!input.trim()) return;

    try {
      const res = await fetch("https://joramk.app.n8n.cloud/webhook/dba39a0c-96f4-4023-b51d-dac735b94193", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      setResponse(data);   // show response
      setInput("");        // clear input field ✅
    } catch (error: any) {
      setResponse({ reply: "⚠️ Failed to connect: " + error.message });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 Ultimate Assistant</Text>

      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Type your message..."
      />

      <Button title="Send" onPress={handleSend} />

      <ScrollView style={styles.responseBox}>
        {response && (
          <Text style={styles.responseText}>
            {response.reply || JSON.stringify(response, null, 2)}
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  responseBox: {
    marginTop: 20,
    flex: 1,
  },
  responseText: {
    fontSize: 16,
    color: "#333",
    lineHeight: 22,
  },
});

