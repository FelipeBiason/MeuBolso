import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { formatCurrency, formatDate } from '../utils/format';

export default function TransactionCard({ item, onPress }) {
  const income = item.tipo === 'receita';
  const color = income ? '#16845D' : '#D65B5B';

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      style={styles.card}
      onPress={onPress}
    >
      <View style={[
        styles.icon,
        { backgroundColor: income ? '#E7F5EE' : '#FCEEEE' }
      ]}>
        <Ionicons
          name={income ? 'arrow-down-outline' : 'arrow-up-outline'}
          size={20}
          color={color}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.description} numberOfLines={1}>
          {item.descricao}
        </Text>

        <Text style={styles.category}>
          {item.categorias?.nome || 'Sem categoria'}
          {'  ·  '}
          {formatDate(item.data)}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={[styles.value, { color }]}>
          {income ? '+' : '−'} {formatCurrency(item.valor)}
        </Text>
        <Text style={styles.type}>
          {income ? 'Receita' : 'Despesa'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EEEA',
  },

  icon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  info: {
    flex: 1,
    marginRight: 8,
  },

  description: {
    fontSize: 13,
    fontWeight: '800',
    color: '#172B25',
  },

  category: {
    color: '#82918B',
    fontSize: 10,
    marginTop: 5,
  },

  right: {
    alignItems: 'flex-end',
  },

  value: {
    fontSize: 12,
    fontWeight: '900',
  },

  type: {
    color: '#82918B',
    fontSize: 10,
    marginTop: 4,
  },
});