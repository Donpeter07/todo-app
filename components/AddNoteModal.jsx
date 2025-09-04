import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const styles = StyleSheet.create({
     modalOverlay: {
    flex:1,
    backgroundColor: "gray",
    justifyContent:"center",
    alignItems:"center"
  },
  modalContent: {
    backgroundColor:"#fff",
    padding:20,
    borderRadius:10,
    width:"80%"
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign:"center"
  },
    modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  cancelButton: {
    backgroundColor: "#ccc",
    padding:10,
    borderRadius:5,
    flex:1,
    marginRight:10,
    alignItems:"center"
  },
  canceButtonText: {
    fontSize:16,
    color:'#333'
  },
  saveButton: {
    backgroundColor: "#007bff",
    padding:10,
    borderRadius:5,
    flex:1,
    alignItems:"center"
  },
  saveButtonText: {
    fontSize:16,
    color:'#fff'
  },
  input: {
    borderWidth:1,
    borderColor:'#ccc',
    borderRadius:6,
    padding:10,
    fontSize:16,
    marginBottom:15
  },

})

const AddNoteModal = ({modalVisible,setModalVisible,newNote,setNewNote,addNote}) => {
  return (
     <Modal
        visible={modalVisible}
        animationType='slide'
        transparent
        onRequestClose={()=> setModalVisible(false)}
    >
        <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
                <Text style={styles.modalTitle}> Add a New Note</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter a note..."
                    placeholderTextColor="#aaa"
                    value={newNote}
                    onChangeText={setNewNote}
                />

                <View style={styles.modalButtons}>
                    <TouchableOpacity style={styles.cancelButton} onPress={()=> setModalVisible(false)}>
                        <Text style={styles.canceButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.saveButton} onPress={addNote} >
                        <Text style={styles.saveButtonText}>Save</Text>
                    </TouchableOpacity>
                    
                </View>

            </View>

        </View>
        
    </Modal>
  )
}

export default AddNoteModal