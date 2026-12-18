export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone: string
  createdAt: string
  updatedAt: string
}

export interface Address {
  id: string
  userId: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  neighborhood: string
  fullAddress: string
  postalCode: string
  isDefault: boolean
  createdAt: string
}

export interface CartItem {
  productId: string
  variantId: string
  size: string
  name: string
  colorName: string
  imageUrl: string
  price: number
  originalPrice: number | null
  quantity: number
  maxStock: number
}

export type OrderStatus =
  | 'preparing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export type ShippingMethod = 'standard' | 'express'

export interface OrderItem {
  productId: string
  variantId: string
  size: string
  name: string
  colorName: string
  imageUrl: string
  unitPrice: number
  quantity: number
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  items: OrderItem[]
  shippingAddress: Omit<Address, 'id' | 'userId' | 'createdAt'>
  shippingMethod: ShippingMethod
  shippingCost: number
  subtotal: number
  discountTotal: number
  total: number
  paymentSummary: string
  status: OrderStatus
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  productName: string
  userId: string
  userName: string
  rating: number
  title: string
  comment: string
  createdAt: string
}
