const VND_FORMATTER = new Intl.NumberFormat('vi-VN')

export function formatVND(amount) {
  return VND_FORMATTER.format(Math.round(amount)) + ' đ'
}
