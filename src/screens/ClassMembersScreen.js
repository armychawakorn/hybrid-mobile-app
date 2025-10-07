import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { ClassAPI } from '../api/client';
import Avatar from '../components/Avatar';
import { colors, spacing, radius } from '../theme';

export default function ClassMembersScreen({ onBack, defaultYear }) {
  const [year, setYear] = useState(defaultYear ? String(defaultYear) : '');
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);

  const fetchMembers = useCallback(async (yr) => {
    if (!yr) return;
    setLoading(true);
    try {
      const res = await ClassAPI.byEnrollmentYear(yr);
      const data = res?.data || res || [];
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      Alert.alert('ดึงรายชื่อไม่สำเร็จ', e?.message || 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (defaultYear) fetchMembers(String(defaultYear));
  }, [defaultYear, fetchMembers]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>สมาชิกตามปีที่เข้าเรียน</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="เช่น 2022"
          value={year}
          onChangeText={setYear}
          keyboardType="number-pad"
          maxLength={4}
        />
        <TouchableOpacity style={styles.searchBtn} onPress={() => fetchMembers(year)}>
          <Text style={styles.searchText}>ค้นหา</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}> 
          <ActivityIndicator />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item?._id || String(Math.random())}
          renderItem={({ item }) => {
            const name = (item.firstname || item.lastname)
              ? `${item.firstname || ''} ${item.lastname || ''}`.trim()
              : (item.name || item.username || item.email || 'ไม่ระบุ');
            return (
              <View style={styles.row}>
                <Avatar user={item} size={42} />
                <View style={{ marginLeft: spacing.sm, flex: 1 }}>
                  <Text style={styles.name}>{name}</Text>
                  <Text style={styles.sub}>{item.email || '-'}</Text>
                </View>
              </View>
            );
          }}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          contentContainerStyle={{ padding: spacing.md, paddingTop: 0, paddingBottom: spacing.xl }}
          ListEmptyComponent={<View style={styles.center}><Text style={styles.sub}>ไม่มีข้อมูล</Text></View>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.md, paddingHorizontal: spacing.md, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  back: { fontSize: 28, color: colors.textSecondary, width: 24, textAlign: 'left' },
  title: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
  searchBar: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.sm },
  input: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, backgroundColor: colors.surface },
  searchBtn: { backgroundColor: colors.primary, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radius.lg },
  searchText: { color: '#fff', fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border },
  name: { fontWeight: '700', color: colors.textPrimary },
  sub: { color: colors.textSecondary },
  center: { padding: spacing.xl, alignItems: 'center' },
});

