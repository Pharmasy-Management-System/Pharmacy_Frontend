import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderTrackingRoutingModule } from './order-tracking-routing.module';
import { OrderTrackingComponent } from './order-tracking.component';

@NgModule({
  declarations: [OrderTrackingComponent],
  imports: [CommonModule, FormsModule, OrderTrackingRoutingModule]
})
export class OrderTrackingModule {}