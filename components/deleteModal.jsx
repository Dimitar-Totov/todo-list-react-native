import { Modal, StyleSheet, Text, View, Pressable, TouchableWithoutFeedback } from 'react-native';

export default function DeleteModal({ visible, onClose, onConfirm }) {
    return (
        <Modal visible={visible} transparent animationType="fade">
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <View style={styles.modal}>
                        <Text style={styles.title}>Are you sure ?</Text>

                        <View style={styles.buttons}>
                            <Pressable style={[styles.btn, styles.cancel]} onPress={onClose}>
                                <Text style={styles.btnText}>Cancel</Text>
                            </Pressable>

                            <Pressable style={[styles.btn, styles.delete]} onPress={onConfirm}>
                                <Text style={styles.btnText}>Delete</Text>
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
    cancel: {
        backgroundColor: "#ccc",
    },
    delete: {
        backgroundColor: "#e11d48",
    },
    btnText: {
        color: "#fff",
        fontWeight: "600",
    },
});