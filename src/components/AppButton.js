import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../theme';

export default function AppButton({ title, onPress, variant = 'primary', disabled = false, style }) {
  const isOutline = variant === 'outline';
  const isDanger = variant === 'danger';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.button,
        isOutline && styles.outline,
        isDanger && styles.danger,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style
      ]}
    >
      <Text style={[styles.text, isOutline && styles.outlineText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48, paddingHorizontal: 18, paddingVertical: 12,
    alignItems: 'center', justifyContent: 'center',
    borderRadius: RADIUS.button, backgroundColor: COLORS.primary
  },
  text: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  outline: { backgroundColor: COLORS.surface, borderColor: COLORS.border, borderWidth: 1 },
  outlineText: { color: COLORS.text },
  danger: { backgroundColor: COLORS.danger },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.82 }
});
