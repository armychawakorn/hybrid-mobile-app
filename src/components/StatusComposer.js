import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, shadows } from '../theme';

export default function StatusComposer({ onSubmit, disabled }) {
  const [text, setText] = useState('');

  const handlePost = async () => {
    if (!text.trim()) return;
    const content = text.trim();
    await onSubmit?.(content);
    setText('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="คุณกำลังคิดอะไรอยู่? แชร์สิ่งที่กำลังเกิดขึ้น..."
        value={text}
        onChangeText={setText}
        multiline
      />
      <View style={styles.row}>
        <View style={{ flex: 1 }} />
        <TouchableOpacity style={[styles.button, disabled && { opacity: 0.6 }]} onPress={handlePost} disabled={disabled}>
          <Text style={styles.buttonText}>โพสต์</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: spacing.md, backgroundColor: colors.surface, ...shadows.card },
  input: { minHeight: 44, maxHeight: 140, fontSize: 15 },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  button: { backgroundColor: colors.primary, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radius.md },
  buttonText: { color: '#fff', fontWeight: '600' },
});
