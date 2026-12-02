import { Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from './AppCard';
import { formatCurrency } from '../utils/format';

export default function SummaryCard({ title, value, type }) {
  const income = type === 'receita';
  const color = income ? '#16845D' : '#D65B5B';

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View style={[
          styles.icon,
          { backgroundColor: income ? '#E7F5EE' : '#FCEEEE' }
        ]}>
          <Ionicons
            name={income ? 'trending-up' : 'trending-down'}
            size={17}
            color={color}
          />
        </View>

        <Text style={styles.title}>{title}</Text>
      </View>

      <Text style={styles.value}>
        {formatCurrency(value)}
      </Text>

      <Text style={[styles.description, { color }]}>
        {income ? 'Dinheiro que entrou' : 'Dinheiro que saiu'}
      </Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 19,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  icon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  title: {
    fontSize: 12,
    color: '#65766E',
    fontWeight: '700',
  },

  value: {
    color: '#172B25',
    fontSize: 17,
    fontWeight: '900',
    marginTop: 13,
  },

  description: {
    fontSize: 9,
    fontWeight: '600',
    marginTop: 5,
  },
});