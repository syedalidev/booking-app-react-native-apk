import { useState } from "react";
import { Alert, View, Image, StyleSheet } from "react-native";
import { GoogleAuthProvider, signInWithCredential } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Text, TextInput } from 'react-native-paper';
import { Button } from 'react-native-paper';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../config/firebase'


GoogleSignin.configure({
  webClientId: '793053748754-bn2njuhtd5fqv5n5ibl25a55a04tha00.apps.googleusercontent.com',
});

function Signuppage({ navigation }) {


  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#fff",
    },
    image: {
      width: 200,
      height: 200,
      marginBottom: 20,
    },
    input: {
      width: "80%",
      marginVertical: 8,
    },
    button: {
      width: "80%",
      marginTop: 10,
    },
  });


  const [name, setName]=useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function onGoogleButtonPress() {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const signInResult = await GoogleSignin.signIn();

    idToken = signInResult.data?.idToken;
    if (!idToken) {
      idToken = signInResult.idToken;
    }
    if (!idToken) {
      throw new Error('No ID token found');
    }

    const googleCredential = GoogleAuthProvider.credential(signInResult.data.idToken);

    return signInWithCredential(getAuth(), googleCredential);
  }




  const createuser = async () => {
    if ( !name || !email || !password) {
      Alert.alert('Please enter email and password');
      return;
    }

    try {

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      console.log(userCredential)

      // Store user info in Firestore

      await setDoc(doc(db, "users", user.uid), {
        name:name,
        email: user.email,
        createdAt: serverTimestamp(),
      });
      Alert.alert('Success', 'User account created & signed in!');
      navigation.replace("Login")


    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        Alert.alert('That email address is already in use!');
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert('That email address is invalid!');
      } else {
        Alert.alert('Error:', error.message);
      }
    };
  };


  console.log(navigation)


  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK9pIsCYx9Z9wPHyN-qDcqJMUALTYV0phaxw&s' }} // Replace with real URL
        style={styles.image}
        resizeMode="cover"
      />

    <TextInput placeholder="Enter Name"
        style={{ width: 80 + "%", margin: 15 }}
        value={name}
        onChangeText={(e) => setName(e)}
      />
     

      <TextInput placeholder="Enter email"
        style={{ width: 80 + "%", margin: 15 }}
        value={email}
        onChangeText={(e) => setEmail(e)}
      />


      <TextInput placeholder="Enter password"
        style={{ width: 80 + "%" }}
        value={password}
        onChangeText={(e) => setPassword(e)}
      />




      <Button style={{ marginTop: 20, width: 80 + "%", borderColor: "black" }}
        title="Sign up" mode="outlined"
        onPress={() => { createuser() }}>
        Sign up
      </Button>

      <Text
        onPress={() => navigation.navigate('Login')}
        style={{
          color: 'blue',
          marginTop: 15,
          textAlign: 'center',
          textDecorationLine: 'underline',
        }}
      >
        Already have an account? Log In
      </Text>
    </View>
  )


}

export default Signuppage