import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';
import { initialsFromUser } from '../utils/format';

export default function Avatar({ user, size = 40 }) {
  const uri = user?.image || '';
  const initials = initialsFromUser(user);
  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: size / 2 }] }>
      {uri ? (
        <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />
      ) : (
        <View style={[styles.fallback, { width: size, height: size, borderRadius: size / 2 }] }>
          <Text style={styles.initials}>{initials}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.subtle, overflow: 'hidden' },
  fallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.subtle },
  initials: { color: colors.textSecondary, fontWeight: '700' },
});

