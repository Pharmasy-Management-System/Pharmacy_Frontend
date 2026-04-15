import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { CartSummary, AddToCartRequest, UpdateCartRequest } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly apiUrl = 'http://localhost:5000/api/cart';

  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  constructor(private http: HttpClient) {}

  getCart(): Observable<CartSummary> {
    return this.http.get<CartSummary>(this.apiUrl).pipe(
      tap(cart => this.cartCountSubject.next(cart.totalItems))
    );
  }

  addToCart(request: AddToCartRequest): Observable<any> {
    return this.http.post(this.apiUrl, request).pipe(
      tap(() => this.refreshCartCount())
    );
  }

  updateQuantity(request: UpdateCartRequest): Observable<any> {
    return this.http.put(this.apiUrl, request).pipe(
      tap(() => this.refreshCartCount())
    );
  }

  removeItem(cartItemId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${cartItemId}`).pipe(
      tap(() => this.refreshCartCount())
    );
  }

  clearCart(): Observable<any> {
    return this.http.delete(this.apiUrl).pipe(
      tap(() => this.cartCountSubject.next(0))
    );
  }

  private refreshCartCount(): void {
    this.getCart().subscribe();
  }
}