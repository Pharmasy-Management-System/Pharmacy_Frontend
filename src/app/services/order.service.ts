import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  OrderSummary,
  OrderDetail,
  CheckoutRequest,
  ReorderRequest
} from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly apiUrl = 'http://localhost:5000/api/order';

  constructor(private http: HttpClient) {}

  checkout(request: CheckoutRequest): Observable<{ message: string; order: OrderDetail }> {
    return this.http.post<{ message: string; order: OrderDetail }>(
      `${this.apiUrl}/checkout`, request
    );
  }

  getOrders(): Observable<OrderSummary[]> {
    return this.http.get<OrderSummary[]>(this.apiUrl);
  }

  getOrderDetail(orderId: number): Observable<OrderDetail> {
    return this.http.get<OrderDetail>(`${this.apiUrl}/${orderId}`);
  }

  trackOrder(orderNumber: string): Observable<OrderDetail> {
    return this.http.get<OrderDetail>(`${this.apiUrl}/track/${orderNumber}`);
  }

  cancelOrder(orderId: number, reason: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${orderId}/cancel`, { reason });
  }

  reorder(request: ReorderRequest): Observable<{ message: string; order: OrderDetail }> {
    return this.http.post<{ message: string; order: OrderDetail }>(
      `${this.apiUrl}/reorder`, request
    );
  }
}