import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

import BouncyCheckbox from "react-native-bouncy-checkbox";
import { Plus, X } from 'lucide-react-native';
import { useState } from 'react';

import "react-native-get-random-values";
import { v4 as uuidv4 } from 'uuid';
import DeleteModal from './components/deleteModal';

export default function App() {
  const [todoInput, setTodoInput] = useState('');
  const [todoList, setTodoList] = useState([]);
  const [emptyInput, setEmptyInput] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTodoId, setSelectedTodoId] = useState(null);

  const onPressCreate = () => {
    const message = todoInput;
    if (message === '') {
      return setEmptyInput(true);
    }
    setTodoList(prev => [...prev, { message, id: uuidv4() }]);
    setTodoInput('');
    setEmptyInput(false);
  }

  const onPressRemove = (todoId) => {
    setModalVisible(true);
    setSelectedTodoId(todoId);
  }

  const onConfirmDelete = () => {
    setTodoList(list => list.filter(todo => todo.id !== selectedTodoId));
    setModalVisible(false);
    setSelectedTodoId(null);
  };
  return (
    <SafeAreaProvider style={{ backgroundColor: '#fff' }} >
      <SafeAreaView>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.welcomeHeader}>ToDo List</Text>
          </View>
          <View style={styles.addToDo}>
            <TextInput value={todoInput} onChangeText={setTodoInput} style={{ width: '50%', borderBottomColor: emptyInput ? 'red' : '#fff', borderBottomWidth: 1, }} placeholder='Add new ToDo' />
            <TouchableOpacity onPress={onPressCreate} hitSlop={2}>
              <Plus />
            </TouchableOpacity>
          </View>
          {emptyInput ? <Text style={{ position: 'absolute', top: 80, color: 'red' }}>You should enter some todo message</Text> : ''}
          <View style={styles.todoList}>
            {todoList.map(list => {
              return (<View key={list.id} style={styles.listContainer}>
                <BouncyCheckbox size={30} fillColor='green' text={list.message} innerIconStyle={{ borderWidth: 2 }} bounceEffectIn={1.1} style={{ width: '90%' }} />
                <TouchableOpacity onPress={() => onPressRemove(list.id)} style={{ marginRight: 10 }}>
                  <X style={{ color: 'red' }} />
                </TouchableOpacity>
              </View>)
            })
            }
          </View>
          <StatusBar style="auto" />
          <DeleteModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            onConfirm={onConfirmDelete}
          />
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 30
  },
  todoList: {
    flexDirection: 'column',
    gap: 10,
    width: '90%',
  },
  listContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
});
