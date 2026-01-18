import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

import BouncyCheckbox from "react-native-bouncy-checkbox";
import { Plus } from 'lucide-react-native';
import { useState } from 'react';

export default function App() {
  const [todoInput, setTodoInput] = useState('');
  const [todoList, setTodoList] = useState([]);

  const onPress = () => {
    const newItem = todoInput; 
    setTodoList(prev => [...prev, newItem]);
    setTodoInput(''); 
  }

  return (
    <SafeAreaProvider >
      <SafeAreaView>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.welcomeHeader}>ToDo List</Text>
          </View>
          <View style={styles.addToDo}>
            <TextInput value={todoInput} onChangeText={setTodoInput} style={{ width: '50%' }} placeholder='Add new ToDo' />
            <TouchableOpacity onPress={onPress}>
              <Plus />
            </TouchableOpacity>
          </View>
          <View style={styles.todoList}>
            {todoList.map(list => <BouncyCheckbox size={30} fillColor='green' text={list} innerIconStyle={{ borderWidth: 2 }} bounceEffectIn={1.1} />)}
          </View>
          <StatusBar style="auto" />
        </View>
      </SafeAreaView>
    </SafeAreaProvider >
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  welcomeHeader: {
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    color: '#477d04'
  },
  addToDo: {
    marginBottom: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20
  },
  todoList: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    width: '90%',
  }
});
