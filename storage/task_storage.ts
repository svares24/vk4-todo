import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Task {
  id: string;
  text: string;
  done: boolean;
}
const TASKS_STORAGE_KEY = 'TASKS_STORAGE_KEY';

export const saveTasks = async (tasks: Task[]) => {
    try {
        const jsonValue = JSON.stringify(tasks);
        await AsyncStorage.setItem(TASKS_STORAGE_KEY, jsonValue);
    } catch (e) {
        console.error('Error saving tasks to storage', e);
    }
};

export const loadTasks = async (): Promise<Task[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
        return JSON.parse(jsonValue || '[]') as Task[];
    } catch (e) {
        console.error('Error loading tasks from storage', e);
        return [];
    }
};