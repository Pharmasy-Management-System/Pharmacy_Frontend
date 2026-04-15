import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
 
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AdminMedicinesComponent } from './admin-medicines/admin-medicines.component';
import { AdminPrescriptionsComponent } from './admin-prescriptions/admin-prescriptions.component';
import { AdminOrdersComponent } from './admin-orders/admin-orders.component';
 
const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: AdminDashboardComponent },
  { path: 'medicines', component: AdminMedicinesComponent },
  { path: 'prescriptions', component: AdminPrescriptionsComponent },
  { path: 'orders', component: AdminOrdersComponent }
];
 
@NgModule({
  declarations: [
    AdminDashboardComponent,
    AdminMedicinesComponent,
    AdminPrescriptionsComponent,
    AdminOrdersComponent
  ],
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule, HttpClientModule,
    RouterModule.forChild(routes)
  ]
})
export class AdminModule { }
