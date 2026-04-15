export interface CartItem {
  id: number;
  medicineId: number;
  medicineName: string;
  imageUrl?: string;
  unitPrice: number;
  quantity: number;
  subTotal: number;
}

export interface CartSummary {
  items: CartItem[];
  totalAmount: number;
  totalItems: number;
}

export interface AddToCartRequest {
  medicineId: number;
  quantity: number;
}

export interface UpdateCartRequest {
  cartItemId: number;
  quantity: number;
}