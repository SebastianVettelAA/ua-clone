import type { Gender, OrderStatus, SportType } from '~/types'

const currencyFormatter = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const dateFormatter = new Intl.DateTimeFormat('tr-TR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

export function formatPrice(amount: number): string {
  return currencyFormatter.format(amount)
}

export function formatDate(isoDate: string): string {
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return dateFormatter.format(parsed)
}

const genderLabels: Record<Gender, string> = {
  men: 'Erkek',
  women: 'Kadın',
  kids: 'Çocuk',
  unisex: 'Unisex',
}

export function getGenderLabel(gender: Gender): string {
  return genderLabels[gender]
}

const sportLabels: Record<SportType, string> = {
  training: 'Antrenman',
  running: 'Koşu',
  basketball: 'Basketbol',
  outdoor: 'Outdoor',
  sportstyle: 'Günlük',
  golf: 'Golf',
  football: 'Futbol',
}

export function getSportLabel(sport: SportType): string {
  return sportLabels[sport]
}

const orderStatusLabels: Record<OrderStatus, string> = {
  preparing: 'Hazırlanıyor',
  shipped: 'Kargoya Verildi',
  delivered: 'Teslim Edildi',
  cancelled: 'İptal Edildi',
}

export function getOrderStatusLabel(status: OrderStatus): string {
  return orderStatusLabels[status]
}

export const FREE_SHIPPING_THRESHOLD = 2500
export const STANDARD_SHIPPING_COST = 79.9
export const EXPRESS_SHIPPING_COST = 149.9
