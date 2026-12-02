import {
  Text,
  TextInput,
  View,
  StyleSheet,
} from 'react-native';

import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function AppInput({ label, error, ...props }) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        style={[
          styles.input,
          props.multiline && styles.multiline,
          error && styles.errorInput,
        ]}
        placeholderTextColor={COLORS.muted}
        selectionColor={COLORS.primary}
        {...props}
      />

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  label: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 13,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 15,
    color: COLORS.text,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  errorInput: {
    borderColor: COLORS.danger,
  },
  error: {
    color: COLORS.danger,
    fontSize: 12,
    marginTop: 5,
  },
});