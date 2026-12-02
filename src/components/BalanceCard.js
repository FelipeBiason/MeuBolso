import { Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppCard from './AppCard';
import { formatCurrency } from '../utils/format';

export default function BalanceCard({ balance }) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View>
          <Text style={styles.label}>SALDO DISPONÍVEL</Text>
          <Text style={styles.value}>
            {formatCurrency(balance)}
          </Text>
        </View>

        <View style={styles.icon}>
          <Ionicons name="wallet-outline" size={25} color="#FFFFFF" />
        </View>
      </View>

      <View style={styles.bottom}>
        <Ionicons name="shield-checkmark-outline" size={15} color="#C6E1D5" />
        <Text style={styles.helper}>Suas finanças em equilíbrio</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#174F40',
    padding: 22,
    borderRadius: 23,
    marginVertical: 15,
    shadowColor: '#174F40',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  label: {
    color: '#BBD9CC',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
  },

  value: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    marginTop: 10,
  },

  icon: {
    backgroundColor: 'rgba(255,255,255,0.13)',
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
    paddingTop: 14,
    marginTop: 18,
  },

  helper: {
    color: '#C6E1D5',
    fontSize: 11,
    marginLeft: 7,
  },
});