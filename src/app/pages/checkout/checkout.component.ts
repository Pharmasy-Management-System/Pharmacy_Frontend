import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartSummary } from 'src/app/models/cart.model';
import { CartService } from 'src/app/services/cart.service';
import { OrderService } from 'src/app/services/order.service';


@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  cart: CartSummary = { items: [], totalAmount: 0, totalItems: 0 };
  loading = false;
  submitting = false;
  errorMessage = '';
  orderPlaced = false;
  placedOrderNumber = '';

  paymentMethods = [
    { value: 'COD',    label: 'Cash on Delivery', icon: '💵' },
    { value: 'Online', label: 'Online Payment',   icon: '💳' },
    { value: 'UPI',    label: 'UPI',               icon: '📱' }
  ];

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadCart();
  }

  buildForm(): void {
    this.checkoutForm = this.fb.group({
      shippingAddress: ['', [Validators.required, Validators.minLength(10)]],
      paymentMethod:   ['COD', Validators.required],
      notes:           ['']
    });
  }

  loadCart(): void {
    this.loading = true;
    this.cartService.getCart().subscribe({
      next: cart => {
        if (cart.items.length === 0) this.router.navigate(['/cart']);
        this.cart = cart;
        this.loading = false;
      },
      error: () => { this.errorMessage = 'Failed to load cart.'; this.loading = false; }
    });
  }

  get f() { return this.checkoutForm.controls; }

  onSubmit(): void {
    if (this.checkoutForm.invalid) return;
    this.submitting = true;
    this.errorMessage = '';

    this.orderService.checkout(this.checkoutForm.value).subscribe({
      next: res => {
        this.orderPlaced = true;
        this.placedOrderNumber = res.order.orderNumber;
        this.submitting = false;
      },
      error: err => {
        this.errorMessage = err.error?.error || 'Checkout failed.';
        this.submitting = false;
      }
    });
  }

  viewOrderHistory(): void { this.router.navigate(['/orders']); }
  trackOrder(): void { this.router.navigate(['/track', this.placedOrderNumber]); }
}