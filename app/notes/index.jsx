import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AddNoteModal from "../../components/AddNoteModal";
import NoteList from "../../components/NoteList";
import { useAuth } from "../../contexts/AuthContext";
import noteService from "../../services/noteService";


const NoteScreen = () => {
  const { user, loading:authLoading} = useAuth();
  const router = useRouter();
  const [notes, setNotes] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotes = async () => {
    setLoading(true);
    const response  = await noteService.getNotes(user.$id);

    if(response.error) {
      setError(response.error)
      Alert.alert("Error",response.error);
    } else {
      setNotes(response.data);
      setError(null);
      
    }
    setLoading(false);
  }

  useEffect(()=> {
    if(!user && !authLoading) {
      router.replace('/auth')
    }
  },[user, authLoading])

console.log("user->>",user)

  useEffect(() => {
    if(user) {
      fetchNotes();
    }
  },[user])

  // {Add new Note}
  const addNote = async () => {
    if (newNote.trim.length === "") return;

    // setNotes((prevNotes) => [
    //     ...prevNotes,
    //     {id: Date.now().toString(), text: newNote}
    // ])
    // setNotes([...notes, { id: Date.now().toString(), text: newNote }]);

    const response = await noteService.addNote(user.$id,newNote);

    if (response.error) {
      Alert.alert("Error",response.error)
    } else {
      setNotes([...notes, response.data])
    }

    setNewNote("");
    setModalVisible(false);
  };

  const deleteNote = async (id) => {
    //alert title, message, button and styling with functionality here.
    Alert.alert("Delete Note", "Are you sure you want to delete this note?",
      [
      {
        text: "Cancel",
        style: 'cancel'
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const response = await noteService.deleteNote(id);
          if(response.error) {
            Alert.error('Error',response.error)
          } else {
            setNotes(notes.filter((note) => note.$id !== id));
          }
        }

      }
    ]
    )
  }

  const editNote = async (id, newText) => {
    if (!newText.trim()) {
      Alert.alert('Error', 'Note text cannot be empty');
      return;
    }

    const response = await noteService.updateNote(id, newText);

    if(response?.error) {
      Alert.alert('Error', response.error);
    } else {
      setNotes((prevNotes) => 
        prevNotes.map((note) => note.$id === id ? {...note, text: response?.data?.text} : note))
    }
  }

  return (
    <View style={styles.container}>
      {/*Note List */}

      {loading ? (
        <ActivityIndicator size="large" color="#0070bff" />
      ) : (
        <>
          {error && <Text style={styles.errorText}>{error} </Text>}

          {notes.length === 0 ? (
            <Text style={styles.noNotesText}>You have no notes</Text>
          ) : (
            <NoteList notes={notes} onDelete={deleteNote} onEdit={editNote} />
          )}
        </>
      )}

      {/* Works like a button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addButtonText}>+ Add Notes</Text>
      </TouchableOpacity>

      {/* Modal */}
      <AddNoteModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        addNote={addNote}
        newNote={newNote}
        setNewNote={setNewNote}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  addButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  errorText: {
    color: "red",
    textAlign:"center",
    marginBottom:10,
    fontSize:16
  },
  noNotesText: {
    textAlign:"center",
    fontSize:18,
    fontWeight:'bold',
    color:"#555",
    marginTop:10
  }
});

export default NoteScreen;
