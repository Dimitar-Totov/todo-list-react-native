import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

import { Plus } from 'lucide-react-native';

export default function App() {
  return (
    <SafeAreaProvider >
      <SafeAreaView>
        <View style={styles.container}>
          <Text style={styles.welcomeHeader}>Daily ToDo</Text>
          <View style={styles.addToDo}>
            <TextInput placeholder='Add new ToDo' />
            <Plus />
          </View>
          <StatusBar style="auto" />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    flexDirection: 'column',
  },
  welcomeHeader: {
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'monospace'
  },
  addToDo: {

  }
});
