import postItImage from '@/assets/images/post-it.png';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from '../contexts/AuthContext';

const HomeScreen = () => {
  const {user, loading} = useAuth();
  const router = useRouter();

  console.log("router...",router)

  useEffect(() => {
    if(!loading && user) {
      router.push('/notes')
    }
  },[user, loading,router])

  if(loading) {
    return (
      <View style={styles.centeredContainer}>
      <ActivityIndicator size='large' color='#007bff'/>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Image  source={postItImage} style={styles.image}/>
      <Text style={styles.title}>Welcome To Notes App</Text>
      <Text style={styles.subtitle}>Capture your thoughts anytime, anywhere</Text>


      <TouchableOpacity
        style={styles.button}
        onPress={()=> router.push("/notes") }
      >
        <Text style={styles.buttontext}>Get Started</Text>
      </TouchableOpacity>


    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor:"#f8f9fa",
    padding: 20,
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 20,
    borderRadius: 10
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000'
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: 'center',
    marginBottom: 16
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 12, //alternative to pt,pb
    paddingHorizontal: 25,
    // paddingTop:12,
    // paddingBottom:12,
    // paddingRight:25,
    // paddingLeft:25,
    borderRadius: 8,
    alignItems: "center",
  },
  buttontext: {
    color:"#fff",
    fontSize: 18,
    fontWeight: 'bold'
  },
  centeredContainer: {
    alignItems:"center",
    justifyContent:'center',
    textAlign:'center'
  }
})

export default HomeScreen;
