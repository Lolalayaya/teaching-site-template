const CHINESE_DIGITS = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

export function arabicToChineseWeek(n) {
  if (n <= 0 || n > 30) return String(n);
  if (n < 10) return CHINESE_DIGITS[n];
  if (n === 10) return '十';
  if (n < 20) return `十${CHINESE_DIGITS[n - 10]}`;
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return `${CHINESE_DIGITS[tens]}十${ones === 0 ? '' : CHINESE_DIGITS[ones]}`;
}

// 標題開頭的「第○週」會被 weekLabel.js 拆成週次標籤，所以週次一定要用中文數字。
export function buildLectureTitle({ week, topic, variant }) {
  const weekCn = arabicToChineseWeek(week);
  return variant === 'recap' ? `第${weekCn}週〔複習〕${topic}` : `第${weekCn}週 ${topic}`;
}
