import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderSummary } from 'src/app/models/order.model';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-order-history',
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.scss']
})
export class OrderHistoryComponent implements OnInit {
  orders: OrderSummary[] = [];
  loading = false;
  errorMessage = '';
  cancellingId: number | null = null;

  statusColors: Record<string, string> = {
    Pending:   'status--pending',
    Confirmed: 'status--confirmed',
    Shipped:   'status--shipped',
    Delivered: 'status--delivered',
    Cancelled: 'status--cancelled'
  };

  constructor(
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void { this.loadOrders(); }

  loadOrders(): void {
    this.loading = true;
    this.orderService.getOrders().subscribe({
      next: orders => { this.orders = orders; this.loading = false; },
      error: () => { this.errorMessage = 'Failed to load orders.'; this.loading = false; }
    });
  }

  viewDetail(orderId: number): void {
    this.router.navigate(['/orders', orderId]);
  }

  trackOrder(orderNumber: string): void {
    this.router.navigate(['/track', orderNumber]);
  }

  cancelOrder(order: OrderSummary): void {
    const reason = prompt('Please provide a reason for cancellation:');
    if (!reason?.trim()) return;
    this.cancellingId = order.id;
    this.orderService.cancelOrder(order.id, reason).subscribe({
      next: () => { this.cancellingId = null; this.loadOrders(); },
      error: err => {
        this.cancellingId = null;
        alert(err.error?.error || 'Cancellation failed.');
      }
    });
  }

  reorder(order: OrderSummary): void {
    const address = prompt('Enter delivery address for reorder:');
    if (!address?.trim()) return;
    this.orderService.reorder({
      originalOrderId: order.id,
      shippingAddress: address,
      paymentMethod: 'COD'
    }).subscribe({
      next: res => {
        alert(`Reorder placed! Order No: ${res.order.orderNumber}`);
        this.loadOrders();
      },
      error: err => alert(err.error?.error || 'Reorder failed.')
    });
  }

  canCancel(status: string): boolean {
    return ['Pending', 'Confirmed'].includes(status);
  }
}