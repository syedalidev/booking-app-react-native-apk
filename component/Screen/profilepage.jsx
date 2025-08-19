// import { View, Text, Image, StyleSheet } from 'react-native';

// function Profile(){

//     const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
//   avatar: { width: 100, height: 100, borderRadius: 50 },
//   name: { fontSize: 24, marginTop: 10 },
//   email: { fontSize: 18, color: 'gray', marginTop: 5 },
// });
//     return(
//         <>
//  <View style={styles.container}>
//       <Image
//         source={{ uri: 'https://i.pravatar.cc/300' }}
//         style={styles.avatar}
//       />
//       <Text style={styles.name}>Ali Syed</Text>
//       <Text style={styles.email}>ali@example.com</Text>
//     </View>
//         </>


//     )
// }

// export default Profile



// screens/ProfileScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth } from '../config/firebase';

export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const uid = auth.currentUser.uid;
        const userRef = doc(db, 'users', uid);
        const docSnap = await getDoc(userRef);

        if (docSnap.exists()) {
          setUserData(docSnap.data());
        } else {
          console.log('No such document!');
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" style={{ flex: 1 }} />;
  }

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: userData?.profileImage || 'https://i.pravatar.cc/150' }}
        style={styles.avatar}
      />
      <Text style={styles.name}>{userData?.name}</Text>
      <Text style={styles.email}>{userData?.email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  name: { fontSize: 24, marginTop: 10 },
  email: { fontSize: 18, color: 'gray', marginTop: 5 },
});
