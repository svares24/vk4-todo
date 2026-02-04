import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import List from './components/list';
import Input from './components/input';
import { loadTasks, saveTasks, Task } from './storage/task_storage';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    loadTasks().then(setTasks);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = () => {
    const text = input.trim();
    if (!text) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now().toString(), text, done: false },
    ]);
    setInput('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <Input value={input} onChangeText={setInput} onAdd={addTask} />
      <List tasks={tasks} onToggle={toggleTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
}); 
