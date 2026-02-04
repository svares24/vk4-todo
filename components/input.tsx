import React from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onAdd: () => void;
};

export default function Input({ value, onChangeText, onAdd }: Props) {
  return (
    <View style={styles.container}>
        <TextInput 
          placeholder='Add task'
          value={value}
          onChangeText={onChangeText}
          style={styles.input}
        />
        <Button title="Add" onPress={onAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginRight: 10,
  },
});