import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

const routes: Routes = [

  // default
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  // prescriptions
  {
    path: 'prescriptions',
    canActivate: [authGuard],
    loadChildren: () => import('./features/prescription/prescription.module')
      .then(m => m.PrescriptionModule)
  },

  // admin
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadChildren: () => import('./features/admin/admin.module')
      .then(m => m.AdminModule)
  },

  // reviews
  {
    path: 'medicines/:id/reviews',
    loadChildren: () => import('./features/review/review.module')
      .then(m => m.ReviewModule)
  },

   {
    path: 'cart',
    loadChildren: () =>
      import('./pages/cart/cart.module').then(m => m.CartModule)
  },

  {
    path: 'checkout',
    loadChildren: () =>
      import('./pages/checkout/checkout.module').then(m => m.CheckoutModule)
  },

  {
    path: 'orders',
    loadChildren: () =>
      import('./pages/order-history/order-history.module')
      .then(m => m.OrderHistoryModule)
  },

  {
    path: 'track',
    loadChildren: () =>
      import('./pages/order-tracking/order-tracking.module')
      .then(m => m.OrderTrackingModule)
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}