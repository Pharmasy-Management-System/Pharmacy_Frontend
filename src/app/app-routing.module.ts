import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

 
const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'prescriptions',
    canActivate: [authGuard],
    loadChildren: () => import('./features/prescription/prescription.module')
      .then(m => m.PrescriptionModule)
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadChildren: () => import('./features/admin/admin.module')
      .then(m => m.AdminModule)
  },
  {
    path: 'medicines/:id/reviews',
    loadChildren: () => import('./features/review/review.module')
      .then(m => m.ReviewModule)
  },
  { path: '**', redirectTo: '/home' }
];
 
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
 
