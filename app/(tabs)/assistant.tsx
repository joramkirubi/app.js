import { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';

export default function AssistantScreen() {
  const [messages, setMessages] = useState([
    { id: '1', sender: 'bot', text: 'Hello! I am your Ultimate Assistant 🤖' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;

    // Add user message
    const newMessage = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages([...messages, newMessage]);

    // Clear input
    setInput('');

    // TODO: Call your n8n/Telegram bot here
    // Example fake reply:
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), sender: 'bot', text: "I'm thinking... 🤔" },
      ]);
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={item.sender === 'user' ? styles.user : styles.bot}>
            {item.text}
          </Text>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={input}
          onChangeText={setInput}
        />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  user: { alignSelf: 'flex-end', backgroundColor: '#DCF8C6', padding: 8, margin: 4, borderRadius: 6 },
  bot: { alignSelf: 'flex-start', backgroundColor: '#eee', padding: 8, margin: 4, borderRadius: 6 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 4, marginRight: 5 },
});

