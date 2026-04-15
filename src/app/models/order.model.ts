export interface OrderSummary {
  id: number;
  orderNumber: string;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  estimatedDelivery?: string;
  itemCount: number;
}

export interface OrderDetail {
  id: number;
  orderNumber: string;
  status: OrderStatus;
  totalAmount: number;
  shippingAddress: string;
  paymentMethod: string;
  createdAt: string;
  estimatedDelivery?: string;
  items: OrderItem[];
  statusHistory: StatusHistory[];
}

export interface OrderItem {
  medicineId: number;
  medicineName: string;
  imageUrl?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface StatusHistory {
  status: string;
  changedAt: string;
  note?: string;
}

export interface CheckoutRequest {
  shippingAddress: string;
  paymentMethod: string;
  notes?: string;
}

export interface ReorderRequest {
  originalOrderId: number;
  shippingAddress: string;
  paymentMethod: string;
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';