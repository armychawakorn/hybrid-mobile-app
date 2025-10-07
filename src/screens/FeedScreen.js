import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { colors, spacing } from '../theme';
import { StatusAPI } from '../api/client';
import { useAuth } from '../store/AuthContext';
import StatusComposer from '../components/StatusComposer';
import StatusItem from '../components/StatusItem';

export default function FeedScreen({ onOpenClassMembers }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await StatusAPI.list();
      const data = res?.data || res || [];
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      Alert.alert('ดึงฟีดไม่สำเร็จ', e?.message || 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAndReplace = useCallback(async (id) => {
    try {
      const res = await StatusAPI.get(id);
      const full = res?.data || res;
      if (full?._id) {
        setItems((prev) => prev.map((x) => (x._id === id ? full : x)));
      }
    } catch (_) {
      // ignore; keep optimistic state
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const postStatus = async (content) => {
    try {
      const res = await StatusAPI.create(content);
      const created = res?.data || res;
      if (created) {
        setItems((prev) => [created, ...prev]);
      }
    } catch (e) {
      Alert.alert('โพสต์ไม่สำเร็จ', e?.message || 'เกิดข้อผิดพลาด');
    }
  };

  const like = async (id) => {
    // optimistic update: add current user id to like array
    setItems((prev) => prev.map((x) => {
      if (x._id !== id) return x;
      const likeArr = Array.isArray(x.like) ? x.like : (Array.isArray(x.likes) ? x.likes : []);
      const mine = user?._id;
      if (mine && !likeArr.includes(mine)) {
        return { ...x, like: [...likeArr, mine] };
      }
      return x;
    }));
    try {
      await StatusAPI.like(id);
      fetchAndReplace(id);
    } catch (e) {
      // rollback by reload this item
      fetchAndReplace(id);
      Alert.alert('กดถูกใจไม่สำเร็จ', e?.message || 'เกิดข้อผิดพลาด');
    }
  };

  const unlike = async (id) => {
    // optimistic update: remove current user id
    setItems((prev) => prev.map((x) => {
      if (x._id !== id) return x;
      const likeArr = Array.isArray(x.like) ? x.like : (Array.isArray(x.likes) ? x.likes : []);
      const mine = user?._id;
      if (mine) {
        const filtered = likeArr.filter((v) => (typeof v === 'string' ? v !== mine : (v?._id !== mine && v?.userId !== mine && v?.id !== mine)));
        return { ...x, like: filtered };
      }
      return x;
    }));
    try {
      await StatusAPI.unlike(id);
      fetchAndReplace(id);
    } catch (e) {
      fetchAndReplace(id);
      Alert.alert('ยกเลิกถูกใจไม่สำเร็จ', e?.message || 'เกิดข้อผิดพลาด');
    }
  };

  const comment = async (id, content) => {
    try {
      await StatusAPI.comment(id, content);
      await fetchAndReplace(id);
    } catch (e) {
      Alert.alert('คอมเมนต์ไม่สำเร็จ', e?.message || 'เกิดข้อผิดพลาด');
    }
  };

  const deleteStatus = async (id) => {
    try {
      await StatusAPI.deleteStatus(id);
      setItems((prev) => prev.filter((x) => x._id !== id));
    } catch (e) {
      Alert.alert('ลบโพสต์ไม่สำเร็จ', e?.message || 'เกิดข้อผิดพลาด');
    }
  };

  const deleteComment = async (statusId, commentId) => {
    try {
      const res = await StatusAPI.deleteComment(commentId, statusId);
      const updated = res?.data || res;
      if (updated?._id) {
        setItems((prev) => prev.map((x) => (x._id === updated._id ? updated : x)));
      } else {
        load();
      }
    } catch (e) {
      Alert.alert('ลบคอมเมนต์ไม่สำเร็จ', e?.message || 'เกิดข้อผิดพลาด');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ฟีด</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => onOpenClassMembers && onOpenClassMembers(undefined)}>
          <Text style={styles.headerBtnText}>สมาชิก</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => item?._id || String(Math.random())}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        ListHeaderComponent={<View style={{ padding: spacing.md }}><StatusComposer onSubmit={postStatus} /></View>}
        renderItem={({ item }) => (
          <View style={styles.itemWrap}>
            <StatusItem
              item={item}
              currentUserId={user?._id}
              onLike={like}
              onUnlike={unlike}
              onComment={comment}
              onDeleteStatus={deleteStatus}
              onDeleteComment={deleteComment}
            />
          </View>
        )}
        ListEmptyComponent={!loading ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>ยังไม่มีโพสต์</Text>
            <Text style={styles.emptyText}>เริ่มโพสต์สิ่งที่คุณสนใจได้เลย</Text>
          </View>
        ) : null}
        contentContainerStyle={{ padding: spacing.md, gap: spacing.md, paddingTop: 0, paddingBottom: spacing.xl }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: spacing.md, paddingBottom: spacing.md, paddingHorizontal: spacing.md, backgroundColor: colors.surface, borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
  headerBtn: { marginLeft: 'auto' },
  headerBtnText: { color: colors.primary, fontWeight: '700' },
  itemWrap: { marginBottom: spacing.md },
  emptyWrap: { alignItems: 'center', paddingVertical: spacing.xl },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  emptyText: { marginTop: 6, color: colors.textSecondary },
});
