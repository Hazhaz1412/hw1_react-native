import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';

export default function ListScreen() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then(res => res.json())
      .then(json => setData(json));
  }, []);

  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text>User id: {item.userId}</Text>
          <Text>Id: {item.id}</Text>
          <Text>Title: {item.title}</Text>
          <Text>Completed: {item.completed.toString()}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#d9a96a',
    margin: 10,
    padding: 15,
    borderRadius: 8,
  },
});
