import { View, ScrollView, StyleSheet } from "react-native";

import React from 'react';
import { Searchbar, Text } from 'react-native-paper';
import { Appbar } from 'react-native-paper';
import { Card } from 'react-native-paper';
import { List, MD3Colors } from 'react-native-paper';

function Chat() {

  const [searchQuery, setSearchQuery] = React.useState('');



  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
    },
    scrollContainer: {
      padding: 10,
      paddingBottom: 50,
    },
    searchbar: {
      marginTop: 10,
    },
    card: {
      marginTop: 20,
    },
  });


  return (
    <View>



      <Appbar.Header>
        <Text style={{ fontSize: 19, fontFamily: 'Roboto', color: 'black' }}>
          Delicious Food
        </Text>
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Searchbar style={{ marginTop: 10, }}
          placeholder="Search"
          onChangeText={setSearchQuery}
          value={searchQuery}
        />


        <Card style={{ marginTop: 20, padding: 10 }}>
          <Card.Cover source={{ uri: 'https://5.imimg.com/data5/ANDROID/Default/2023/4/303994494/NZ/IY/AF/188721010/product-jpeg-500x500.jpg' }} />
        </Card>



        <List.Section>
          <List.Subheader>Some title</List.Subheader>
          <List.Item title="First Item" left={() => <List.Icon icon="folder" />} />
          <List.Item
            title="Second Item"
            left={() => <List.Icon color={MD3Colors.tertiary70} icon="folder" />}
          />
        </List.Section>



        <Card style={{ marginTop: 20, padding: 10 }}>
          <Card.Cover source={{ uri: 'https://5.imimg.com/data5/ANDROID/Default/2023/4/303994494/NZ/IY/AF/188721010/product-jpeg-500x500.jpg' }} />
        </Card>


      </ScrollView>
    </View>

  )




}

export default Chat