

import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Button, StyleSheet,
  Alert, FlatList, ActivityIndicator, ScrollView
} from 'react-native';
import { collection, addDoc, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';

export default function AppointmentScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [preferredDateTime, setPreferredDateTime] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch appointments in real-time
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'appointments'),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setAppointments(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleSubmit = async () => {
    if (!name || !phone || !reason || !preferredDateTime) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, 'appointments'), {
        name,
        phone,
        reason,
        preferredDateTime,
        status: 'pending', // 👈 default status
        createdAt: serverTimestamp()
      });

      Alert.alert('Success', 'Appointment submitted for approval.');
      setName('');
      setPhone('');
      setReason('');
      setPreferredDateTime('');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save appointment.');
    } finally {
      setLoading(false);
    }
  };

  const renderStatus = (status) => {
    switch (status) {
      case 'approved':
        return <Text style={{ color: 'green', fontWeight: 'bold' }}>Approved</Text>;
      case 'rejected':
        return <Text style={{ color: 'red', fontWeight: 'bold' }}>Rejected</Text>;
      default:
        return <Text style={{ color: 'orange', fontWeight: 'bold' }}>Pending</Text>;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Book Appointment</Text>

      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={phone}
        keyboardType="phone-pad"
        onChangeText={setPhone}
      />

      <TextInput
        style={styles.input}
        placeholder="Reason"
        value={reason}
        onChangeText={setReason}
      />

      <TextInput
        style={styles.input}
        placeholder="Preferred Date & Time"
        value={preferredDateTime}
        onChangeText={setPreferredDateTime}
      />

      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <Button title="Submit" onPress={handleSubmit} />
      )}

      <Text style={styles.subHeading}>Your Appointments</Text>

      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>Name: {item.name}</Text>
            <Text style={styles.cardText}>Phone: {item.phone}</Text>
            <Text style={styles.cardText}>Reason: {item.reason}</Text>
            <Text style={styles.cardText}>Preferred: {item.preferredDateTime}</Text>
            <Text style={styles.cardText}>
              Status: {renderStatus(item.status)}
            </Text>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 50,
    backgroundColor: '#f2f2f2',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },
  subHeading: {
    fontSize: 20,
    fontWeight: '600',
    marginVertical: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  cardText: {
    fontSize: 14,
    marginBottom: 4
  }
});
