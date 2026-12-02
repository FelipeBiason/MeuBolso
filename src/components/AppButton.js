import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function AppButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        styles.button,
        variant === 'secondary' && styles.secondary,
        variant === 'danger' && styles.danger,
        (disabled || loading) && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={[
          styles.text,
          variant === 'secondary' && styles.secondaryText,
        ]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#176B55',
    paddingVertical: 13,
    paddingHorizontal: 25,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 115,
    marginVertical: 7,
  },

  secondary: {
    backgroundColor: '#E7F3EE',
    borderWidth: 1,
    borderColor: '#D4E8DE',
  },

  danger: {
    backgroundColor: '#D65B5B',
  },

  disabled: {
    opacity: 0.55,
  },

  text: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  secondaryText: {
    color: '#176B55',
  },
});