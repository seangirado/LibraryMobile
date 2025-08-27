import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function BookFormScreen() {
  const navigation = useNavigation();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [genre, setGenre] = useState('');

  const handleSubmit = () => {
    navigation.navigate('Confirmation', {
      title,
      author,
      isbn,
      publishedDate,
      genre,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Book Form</Text>
      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Author"
        value={author}
        onChangeText={setAuthor}
      />
      <TextInput
        style={styles.input}
        placeholder="ISBN"
        value={isbn}
        onChangeText={setIsbn}
      />
      <TextInput
        style={styles.input}
        placeholder="Published Date"
        value={publishedDate}
        onChangeText={setPublishedDate}
      />
      <TextInput
        style={styles.input}
        placeholder="Genre"
        value={genre}
        onChangeText={setGenre}
      />
      <Button
        title="Submit"
        onPress={handleSubmit}
        disabled={!title || !author || !isbn || !publishedDate || !genre}
      />
    </View>
  );
}

function ConfirmationScreen({ route, navigation }) {
  const { title, author, isbn, publishedDate, genre } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Submitted!</Text>
      <Text>Title: {title}</Text>
      <Text>Author: {author}</Text>
      <Text>ISBN: {isbn}</Text>
      <Text>Published Date: {publishedDate}</Text>
      <Text>Genre: {genre}</Text>
      <Button
        title="Go Back"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="BookForm" component={BookFormScreen} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
  },
});
