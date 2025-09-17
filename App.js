
import { StyleSheet, Text, View } from 'react-native';
import Cadastro from './componentes/Cadastro';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Hello world
      </Text>
      <Cadastro></Cadastro>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
