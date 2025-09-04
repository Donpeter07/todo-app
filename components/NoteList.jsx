import { FlatList, View } from "react-native";
import Noteitem from "./Noteitem";

const NoteList = ({ notes,onDelete,onEdit }) => {
  return (
    <View>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.$id}
        renderItem={({ item }) => <Noteitem note={item} 
        onDelete={onDelete}
        onEdit={onEdit}/>}
      />
    </View>
  );
};

export default NoteList;
