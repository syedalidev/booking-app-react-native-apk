
import React, { useState } from "react";
import { Alert, View, Text, Image, StyleSheet } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { getAuth, signInWithEmailAndPassword } from '@react-native-firebase/auth';


function loginpage({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  const loginUser = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    signInWithEmailAndPassword(getAuth(), email, password)
      .then(() => {
        Alert.alert('Success', 'Logged in successfully!');
        navigation.replace('Mainpage');
      })
      .catch(error => {
        if (error.code === 'auth/user-not-found') {
          Alert.alert('User not found');
        } else if (error.code === 'auth/wrong-password') {
          Alert.alert('Incorrect password');
        } else {
          Alert.alert('Login error', error.message);
        }
      });
  };


  const onGoogleButtonPress = async () => {
    // Simulate Google sign-in
    console.log("Signed in with Google!");
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkcK3mdZiUwsTV38rqngYexICfWc0B8y5pcA&s' }} // Replace with real URL
        style={styles.image}
        resizeMode="cover"
      />

      <TextInput
        placeholder="Enter email"
        style={styles.input}
        value={email}
        onChangeText={(e) => setEmail(e)}
      />

      <TextInput
        placeholder="Enter password"
        style={styles.input}
        value={password}
        onChangeText={(e) => setPassword(e)}
        secureTextEntry
      />

      <Button
        style={styles.button}
        mode="outlined"
        onPress={() => { loginUser() }}
      >
        Sign In
      </Button>

      <Button
        style={styles.button}
        mode="outlined"
        onPress={onGoogleButtonPress}
      >
        Google Sign-In
      </Button>


      <Text
        onPress={() => navigation.navigate('Signup')}
        style={{
          color: 'blue',
          marginTop: 15,
          textAlign: 'center',
          textDecorationLine: 'underline',
        }}
      >
        Already have an account? signup
      </Text>
    </View>
  );
}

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

export default loginpage;













