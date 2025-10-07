export function formatTimeAgo(isoString) {
  if (!isoString) return '';
  const now = new Date();
  const then = new Date(isoString);
  const diff = (now - then) / 1000;
  if (diff < 60) return 'เมื่อสักครู่';
  const min = Math.floor(diff / 60);
  if (min < 60) return `${min} นาทีที่แล้ว`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} ชั่วโมงที่แล้ว`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day} วันที่แล้ว`;
  return then.toLocaleDateString();
}

export function initialsFromUser(user) {
  if (!user) return '?';
  if (user.firstname || user.lastname) {
    const i1 = (user.firstname || '').charAt(0);
    const i2 = (user.lastname || '').charAt(0);
    return (i1 + i2).toUpperCase() || '?';
  }
  const email = user.email || user.username || '';
  const base = email.split('@')[0] || email;
  return (base.slice(0, 2)).toUpperCase() || '?';
}

