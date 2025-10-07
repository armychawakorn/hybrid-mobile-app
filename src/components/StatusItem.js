import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import Avatar from './Avatar';
import { colors, radius, spacing, shadows } from '../theme';
import { formatTimeAgo } from '../utils/format';

export default function StatusItem({ item, currentUserId, onLike, onUnlike, onComment, onDeleteStatus, onDeleteComment }) {
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const likeArray = Array.isArray(item?.like) ? item.like : (Array.isArray(item?.likes) ? item.likes : []);
  const likeCount = likeArray.length ?? (item?.likeCount ?? item?.likesCount ?? 0);

  const isLiked = useMemo(() => {
    if (item?.liked != null) return !!item.liked;
    if (!Array.isArray(likeArray) || !currentUserId) return false;
    return likeArray.some((v) => {
      if (typeof v === 'string') return v === currentUserId;
      if (v && typeof v === 'object') return v._id === currentUserId || v.userId === currentUserId || v.id === currentUserId;
      return false;
    });
  }, [likeArray, currentUserId, item?.liked]);

  const author = useMemo(() => {
    const u = item?.createdBy || item?.user || item?.author || item?.owner;
    if (!u) return 'ไม่ระบุผู้เขียน';
    if (typeof u === 'string') return 'ไม่ระบุผู้เขียน';
    if (u.firstname || u.lastname) {
      return `${u.firstname || ''} ${u.lastname || ''}`.trim() || 'ไม่ระบุผู้เขียน';
    }
    return u.name || u.username || u.email || 'ไม่ระบุผู้เขียน';
  }, [item]);

  const handleSubmitComment = async () => {
    const content = comment.trim();
    if (!content) return;
    setSubmitting(true);
    try {
      await onComment?.(item._id, content);
      setComment('');
    } finally {
      setSubmitting(false);
    }
  };

  const createdAt = item?.createdAt || item?.updatedAt;
  const commentsArray = Array.isArray(item?.comments) ? item.comments : (Array.isArray(item?.comment) ? item.comment : []);
  const commentCount = commentsArray.length;

  const isOwner = useMemo(() => {
    const u = item?.createdBy;
    if (!u) return false;
    if (typeof u === 'string') return u === currentUserId;
    return u._id === currentUserId;
  }, [item, currentUserId]);

  const confirmDeletePost = () => {
    if (!isOwner) return;
    const id = item?._id;
    if (!id) return;
    // Confirm
    // Use native Alert
    const { Alert } = require('react-native');
    Alert.alert('ยืนยันการลบโพสต์', 'คุณต้องการลบโพสต์นี้หรือไม่?', [
      { text: 'ยกเลิก', style: 'cancel' },
      { text: 'ลบ', style: 'destructive', onPress: () => onDeleteStatus?.(id) },
    ]);
  };

  const handleLongPressComment = (c) => {
    const cu = c?.createdBy;
    const cid = c?._id;
    if (!cid) return;
    const isMyComment = (() => {
      if (!cu) return false;
      if (typeof cu === 'string') return cu === currentUserId;
      return cu._id === currentUserId || cu.id === currentUserId || cu.userId === currentUserId;
    })();
    if (!isMyComment) return;
    const { Alert } = require('react-native');
    Alert.alert('ลบความคิดเห็น', 'ต้องการลบความคิดเห็นนี้หรือไม่?', [
      { text: 'ยกเลิก', style: 'cancel' },
      { text: 'ลบ', style: 'destructive', onPress: () => onDeleteComment?.(item?._id, cid) },
    ]);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Avatar user={item?.createdBy} size={42} />
        <View style={{ marginLeft: spacing.sm, flex: 1 }}>
          <Text style={styles.author}>{author}</Text>
          <Text style={styles.meta}>{formatTimeAgo(createdAt)}</Text>
        </View>
        {isOwner && (
          <TouchableOpacity onPress={confirmDeletePost} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={{ fontSize: 20, color: colors.textSecondary }}>⋯</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.content}>{item?.content}</Text>

      <View style={styles.divider} />
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => (isLiked ? onUnlike?.(item._id) : onLike?.(item._id))} style={styles.actionBtn}>
          <Text style={[styles.actionText, isLiked && { color: colors.like, fontWeight: '700' }]}>{isLiked ? 'ถูกใจแล้ว' : 'ถูกใจ'}</Text>
        </TouchableOpacity>
        <Text style={styles.countText}>{likeCount} ถูกใจ • {commentCount} ความคิดเห็น</Text>
      </View>

      <View style={styles.commentRow}>
        <TextInput
          style={styles.commentInput}
          placeholder="เขียนความคิดเห็น..."
          value={comment}
          onChangeText={setComment}
        />
        <TouchableOpacity onPress={handleSubmitComment} style={styles.commentBtn} disabled={submitting}>
          <Text style={styles.commentBtnText}>ส่ง</Text>
        </TouchableOpacity>
      </View>

      {(() => {
        const list = Array.isArray(item?.comments) ? item.comments : (Array.isArray(item?.comment) ? item.comment : []);
        return list.length > 0 ? (
          <View style={styles.commentsWrap}>
          {list.map((c) => {
            const cu = c?.createdBy;
            const cname = (cu && typeof cu === 'object')
              ? (cu.firstname || cu.lastname ? `${cu.firstname || ''} ${cu.lastname || ''}`.trim() : (cu.name || cu.username || cu.email || 'ไม่ระบุ'))
              : 'ไม่ระบุ';
            return (
              <TouchableOpacity key={c?._id || Math.random()} activeOpacity={0.8} onLongPress={() => handleLongPressComment(c)}>
              <View style={styles.commentItem}>
                <Text style={styles.commentAuthor}>{cname}</Text>
                <Text style={styles.commentContent}>{c?.content}</Text>
              </View>
              </TouchableOpacity>
            );
          })}
          </View>
        ) : null;
      })()}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.md, borderWidth: 1, borderColor: colors.border, ...shadows.card },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  author: { fontWeight: '700', color: colors.textPrimary },
  meta: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  content: { fontSize: 16, lineHeight: 22, color: colors.textPrimary, marginTop: spacing.sm },
  divider: { height: 1, backgroundColor: colors.border, marginTop: spacing.md },
  actions: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  actionBtn: { marginRight: spacing.lg },
  actionText: { color: colors.textSecondary },
  countText: { color: colors.textSecondary, marginLeft: 'auto' },
  commentRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  commentInput: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, marginRight: spacing.sm },
  commentBtn: { backgroundColor: colors.primary, borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  commentBtnText: { color: '#fff', fontWeight: '600' },
  commentsWrap: { marginTop: spacing.sm },
  commentItem: { backgroundColor: colors.subtle, borderRadius: radius.lg, padding: spacing.sm, marginTop: spacing.xs },
  commentAuthor: { fontWeight: '600', marginBottom: 2, color: colors.textPrimary },
  commentContent: { color: colors.textPrimary },
});
