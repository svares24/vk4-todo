import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import type { Task } from '../storage/task_storage';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
};

export default function Row({ task, onToggle }: Props) {
    return (
        <Pressable
          style={[styles.row, task.done && styles.doneRow]}
          onPress={() => onToggle(task.id)}>
          <Text style={[styles.text, task.done && styles.doneText]}>
            {task.text}
            </Text> 
        </Pressable>
    )
}
const styles = StyleSheet.create({
  row: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
    doneRow: {
    backgroundColor: '#d3ffd3',
    },
    text: {
    fontSize: 18,
    },
    doneText: {
    textDecorationLine: 'line-through',
    color: '#888',
    },
});