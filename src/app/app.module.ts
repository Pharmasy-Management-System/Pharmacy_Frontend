import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { MedicineCardComponent } from './components/medicine-card/medicine-card.component';
import { RatingStarsComponent } from './components/rating-stars/rating-stars.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { UserDashboardComponent } from './pages/user-dashboard/user-dashboard.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { MedicinesComponent } from './pages/medicines/medicines.component';
import { MedicineDetailsComponent } from './pages/medicine-details/medicine-details.component';
import { HealthPackagesComponent } from './pages/health-packages/health-packages.component';
import { CartComponent } from './pages/cart/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { OrderHistoryComponent } from './pages/order-history/order-history.component';
import { OrderTrackingComponent } from './pages/order-tracking/order-tracking.component';
import { UploadPrescriptionComponent } from './pages/upload-prescription/upload-prescription.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { ManageMedicinesComponent } from './pages/manage-medicines/manage-medicines.component';
import { ManageOrdersComponent } from './pages/manage-orders/manage-orders.component';
import { ManageUsersComponent } from './pages/manage-users/manage-users.component';
import { ManageDiscountsComponent } from './pages/manage-discounts/manage-discounts.component';
import { LoyaltyWidgetComponent } from './features/loyalty-widget/loyalty-widget.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    MedicineCardComponent,
    RatingStarsComponent,
    HomeComponent,
    LoginComponent,
    RegisterComponent,
    UserDashboardComponent,
    ProfileComponent,
    MedicinesComponent,
    MedicineDetailsComponent,
    HealthPackagesComponent,
    CartComponent,
    CheckoutComponent,
    OrderHistoryComponent,
    OrderTrackingComponent,
    UploadPrescriptionComponent,
    AdminDashboardComponent,
    ManageMedicinesComponent,
    ManageOrdersComponent,
    ManageUsersComponent,
    ManageDiscountsComponent,
    LoyaltyWidgetComponent
  ],
  imports: [
   BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    AppRoutingModule

  ],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule { }
