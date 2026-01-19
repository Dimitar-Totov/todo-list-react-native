import { useState } from 'react';
import { Modal, StyleSheet, Text, View, Pressable, TouchableWithoutFeedback, TextInput, Platform } from 'react-native';
import { X } from 'lucide-react-native';

export default function EditModal({ visible, onClose, oldMessage, onSave }) {
    const [newMessage, setNewMessage] = useState('')

    return (
        <Modal visible={visible} transparent animationType="fade">
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <View style={styles.modal}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                            <Text style={styles.title}>Edit your ToDo message</Text>
                            <X />
                        </View>
                        <TextInput defaultValue={oldMessage} blurOnSubmit={true} onSubmitEditing={() => onSave(newMessage)} onChangeText={setNewMessage} style={styles.newInputMessage} />
                        <View style={styles.buttons}>
                            <Pressable onPress={() => onSave(newMessage)} style={[styles.btn, styles.save]} >
                                <Text style={styles.btnText}>Save</Text>
                            </Pressable>

                            <Pressable onPress={onClose} style={[styles.btn, styles.close]}>
                                <Text style={styles.btnText}>Close</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modal: {
        width: "80%",
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 15,
        alignItems: "center",
    },
    title: {
        fontSize: 20,
        fontWeight: "600",
        marginBottom: 20,
    },
    newInputMessage: {
        borderColor: '#ece7e7',
        borderWidth: 1.5,
        borderRadius: 10,
        paddingLeft: 10,
        width: '95%',
        marginBottom: 20,
        paddingVertical: 7,
    },
    buttons: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
    },
    btn: {
        flex: 1,
        padding: 12,
        borderRadius: 10,
        alignItems: "center",
        marginHorizontal: 5,
    },
    save: {
        backgroundColor: "#3bb715",
    },
    close: {
        backgroundColor: "#757373",
    },
    btnText: {
        color: "#fff",
        fontWeight: "600",
    },
});