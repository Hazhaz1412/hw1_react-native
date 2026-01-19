import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Button title="Login" onPress={() => navigation.navigate('Login')} />
      <View style={{ height: 20 }} />
      <Button title="Register" onPress={() => navigation.navigate('Register')} />
      <View style={{ height: 20 }} />
      <Button title="View List (Task 2)" onPress={() => navigation.navigate('List')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
});
