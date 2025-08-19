



import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Button, Alert, StyleSheet, ScrollView, FlatList, ActivityIndicator
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { collection, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

export default function Help() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Food');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState([]);
  const [fetching, setFetching] = useState(true);

  const handleSubmit = async () => {
    if (!name || !phone || !description) {
      Alert.alert('Please fill all required fields.');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'helpRequests'), {
        name,
        phone,
        category,
        description,
        status: 'pending',
        createdAt: serverTimestamp()
      });

      Alert.alert('Success', 'Your request has been submitted.');
      setName('');
      setPhone('');
      setCategory('Food');
      setDescription('');
      fetchRequests(); // refresh list
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong.');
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

  const fetchRequests = async () => {
    try {
      setFetching(true);
      const querySnapshot = await getDocs(collection(db, 'helpRequests'));
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRequests(data);
    } catch (error) {
      console.error('Error loading requests:', error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Name: {item.name}</Text>
      <Text>Phone: {item.phone}</Text>
      <Text>Category: {item.category}</Text>
      <Text>Description: {item.description}</Text>
       <Text>Status: {renderStatus(item.status)}</Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Request Help</Text>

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

      <Text style={styles.label}>Category</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={category}
          onValueChange={(value) => setCategory(value)}
          style={styles.picker}
        >
          <Picker.Item label="Food" value="Food" />
          <Picker.Item label="Health" value="Health" />
          <Picker.Item label="Education" value="Education" />
          <Picker.Item label="Other" value="Other" />
        </Picker>
      </View>

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Describe your need..."
        value={description}
        multiline
        numberOfLines={4}
        onChangeText={setDescription}
      />

      <Button
        title={loading ? 'Submitting...' : 'Submit'}
        onPress={handleSubmit}
        disabled={loading}
      />

      <Text style={[styles.heading, { marginTop: 30 }]}>Submitted Requests</Text>

      {fetching ? (
        <ActivityIndicator size="large" color="#007BFF" />
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          scrollEnabled={false}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 60,
    backgroundColor: '#f4f4f4',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 15,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 15,
  },
  picker: {
    height: 50,
    width: '100%',
  },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  cardTitle: {
    fontWeight: 'bold',
    marginBottom: 4
  }
});
