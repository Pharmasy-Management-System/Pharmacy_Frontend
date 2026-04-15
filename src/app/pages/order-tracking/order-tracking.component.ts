import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderDetail } from 'src/app/models/order.model';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-order-tracking',
  templateUrl: './order-tracking.component.html',
  styleUrls: ['./order-tracking.component.scss']
})
export class OrderTrackingComponent implements OnInit {
  orderNumber = '';
  searchInput  = '';
  order: OrderDetail | null = null;
  loading = false;
  errorMessage = '';

  steps = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const num = params.get('orderNumber');
      if (num) { this.orderNumber = num; this.searchInput = num; this.loadOrder(num); }
    });
  }

  loadOrder(orderNumber: string): void {
    this.loading = true;
    this.errorMessage = '';
    this.orderService.trackOrder(orderNumber).subscribe({
      next: order => { this.order = order; this.loading = false; },
      error: () => { this.errorMessage = 'Order not found. Please check the order number.'; this.loading = false; }
    });
  }

  search(): void {
    if (!this.searchInput.trim()) return;
    this.loadOrder(this.searchInput.trim());
  }

  getStepIndex(status: string): number {
    return this.steps.indexOf(status);
  }

  isCancelled(): boolean {
    return this.order?.status === 'Cancelled';
  }
}