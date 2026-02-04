import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import type { Task } from '../storage/task_storage';
import Row from './row';

type Props = {
  tasks: Task[];
  onToggle: (id: string) => void;
};

export default function List({ tasks, onToggle }: Props) {
    return (
        <SwipeListView
          data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <Row task={item} onToggle={onToggle} />}
            renderHiddenItem={() => <View style={styles.rowBack} />}
            rightOpenValue={-75}
            disableRightSwipe
        />
    );   
}

const styles = StyleSheet.create({
    rowBack: {
    alignItems: 'center',
    backgroundColor: '#DDD',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingRight: 15,
  },
});