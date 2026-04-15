import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem, CartSummary } from 'src/app/models/cart.model';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart: CartSummary = { items: [], totalAmount: 0, totalItems: 0 };
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.loading = true;
    this.cartService.getCart().subscribe({
      next: cart => { this.cart = cart; this.loading = false; },
      error: () => { this.errorMessage = 'Failed to load cart.'; this.loading = false; }
    });
  }

  updateQuantity(item: CartItem, newQty: number): void {
    if (newQty < 1) return;
    this.cartService.updateQuantity({ cartItemId: item.id, quantity: newQty }).subscribe({
      next: () => this.loadCart(),
      error: err => this.errorMessage = err.error?.error || 'Failed to update quantity.'
    });
  }

  removeItem(cartItemId: number): void {
    this.cartService.removeItem(cartItemId).subscribe({
      next: () => { this.successMessage = 'Item removed.'; this.loadCart(); },
      error: () => this.errorMessage = 'Failed to remove item.'
    });
  }

  clearCart(): void {
    if (!confirm('Are you sure you want to clear the cart?')) return;
    this.cartService.clearCart().subscribe({
      next: () => { this.cart = { items: [], totalAmount: 0, totalItems: 0 }; },
      error: () => this.errorMessage = 'Failed to clear cart.'
    });
  }

  proceedToCheckout(): void {
    this.router.navigate(['/checkout']);
  }

  dismissMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }
}