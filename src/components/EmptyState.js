import {
  Text,
  View,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function EmptyState() {
  return (
    <View style={styles.box}>
      <View style={styles.icon}>
        <Ionicons
          name="receipt-outline"
          size={25}
          color="#176B55"
        />
      </View>

      <Text style={styles.title}>
        Tudo tranquilo por aqui
      </Text>

      <Text style={styles.text}>
        Adicione sua primeira receita ou despesa para começar a acompanhar seu dinheiro.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  icon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: '#E7F3EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '900',
    color: '#172B25',
    textAlign: 'center',
  },
  text: {
    color: '#82918B',
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 19,
    fontSize: 12,
  },
});