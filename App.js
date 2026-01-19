import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

import BouncyCheckbox from "react-native-bouncy-checkbox";
import { Plus, X, Pencil, Pen } from 'lucide-react-native';
import { useState } from 'react';

import "react-native-get-random-values";
import { v4 as uuidv4 } from 'uuid';
import DeleteModal from './components/deleteModal';
import EditModal from './components/editModal';

export default function App() {
  const [todoInput, setTodoInput] = useState('');
  const [todoList, setTodoList] = useState([]);

  const [emptyInput, setEmptyInput] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedTodoId, setSelectedTodoId] = useState(null);
  const [editMessage, setEditMessage] = useState('');

  const onPressCreate = () => {
    const message = todoInput;
    if (message === '') {
      return setEmptyInput(true);
    }
    setTodoList(prev => [...prev, { message, id: uuidv4() }]);
    setTodoInput('');
    setEmptyInput(false);
  }

  const onPressDelete = (todoId) => {
    setDeleteModalVisible(true);
    setSelectedTodoId(todoId);
  }

  const onConfirmDelete = () => {
    setTodoList(list => list.filter(todo => todo.id !== selectedTodoId));
    setDeleteModalVisible(false);
    setSelectedTodoId(null);
  };

  const onPressEdit = (todoId) => {
    const todoMessage = todoList.find(todo => todo.id === todoId).message;
    setEditModalVisible(true)
    setEditMessage(todoMessage);
  }

  const onEditConfirm = (newMessage) => {
    setTodoList(oldList => oldList.map(list => list.message === editMessage ? { ...list, message: newMessage } : list));
    setEditModalVisible(false)
  }

  return (
    <SafeAreaProvider style={{ backgroundColor: '#fff' }} >
      <SafeAreaView style={{ flexGrow: 1 }}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.welcomeHeader}>ToDo List</Text>
          </View>
          <View style={styles.addToDo}>
            <TextInput value={todoInput} blurOnSubmit={true} onChangeText={setTodoInput} onSubmitEditing={onPressCreate} style={{ width: '50%', borderBottomColor: emptyInput ? 'red' : '#fff', borderBottomWidth: 1, height: 50, fontSize: 20 }} placeholder='Add new ToDo' />
            <TouchableOpacity onPress={onPressCreate} hitSlop={2}>
              <Plus />
            </TouchableOpacity>
          </View>
          {emptyInput ? <Text style={{ position: 'absolute', top: 110, left:70, color: 'red' }}>You should enter some todo message</Text> : ''}
          <ScrollView style={{ width: '100%', flexGrow: 1 }}>
            <View style={styles.todoList}>
              {todoList.map(list => {
                return (
                  <View key={list.id} style={styles.listContainer}>
                    <BouncyCheckbox size={30} fillColor='green' text={list.message} innerIconStyle={{ borderWidth: 2 }} bounceEffectIn={1.1} style={{ width: '50%', marginRight: 40 }} />
                    <View style={styles.buttonsContainer}>
                      <TouchableOpacity onPress={() => setEditModalVisible(true)}>
                        <Pencil size={19} onPress={() => onPressEdit(list.id)} />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => onPressDelete(list.id)} >
                        <X size={25} style={{ color: 'red' }} />
                      </TouchableOpacity>
                    </View>
                  </View>)
              })
              }
            </View>
          </ScrollView>
          <StatusBar style="auto" />
          <EditModal
            visible={editModalVisible}
            onClose={() => setEditModalVisible(false)}
            oldMessage={editMessage}
            onSave={onEditConfirm}
          />
          <DeleteModal
            visible={deleteModalVisible}
            onClose={() => setDeleteModalVisible(false)}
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
    color: '#477d04',
    marginBottom: 7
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
    alignItems: 'center',
    marginLeft: 15,
    padding: 1
  },
  listContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 5
  }
});
