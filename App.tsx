import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
<View style={styles.container}>
      <StatusBar style="auto" />

      <Text>Teyvat Codes</Text>

      <View>
        <Text>TEYVAT-DEMO test</Text>

        <View>
          <Text>60 Primogems</Text>
          <Text>Before 31.12.2026</Text>
        </View>
      </View>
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
