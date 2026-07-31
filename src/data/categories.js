export const CATEGORIES = [
  { id: 'an-uong', label: 'Ăn uống', color: '#f97316' },
  { id: 'di-chuyen', label: 'Di chuyển', color: '#3b82f6' },
  { id: 'luu-tru', label: 'Lưu trú', color: '#8b5cf6' },
  { id: 've-choi', label: 'Vé & vui chơi', color: '#10b981' },
  { id: 'mua-sam', label: 'Mua sắm', color: '#ec4899' },
  { id: 'khac', label: 'Khác', color: '#64748b' },
]

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1]
}
