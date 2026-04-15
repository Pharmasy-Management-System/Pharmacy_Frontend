import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
 
interface DashboardStats {
  totalOrders: number;
  pendingPrescriptions: number;
  totalMedicines: number;
  totalUsers: number;
  totalRevenue: number;
  lowStockMedicines: number;
  recentOrders: any[];
}
 
@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  isLoading = true;
  activeTab = 'overview';
 
  constructor(private http: HttpClient) {}
 
  ngOnInit(): void { this.loadDashboard(); }
 
  loadDashboard(): void {
    this.http.get<any>(`${environment.apiUrl}/admin/dashboard`).subscribe({
      next: (res) => { this.stats = res.data; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }
 
  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      pending: 'badge-warning', confirmed: 'badge-info',
      processing: 'badge-info', shipped: 'badge-primary',
      delivered: 'badge-success', cancelled: 'badge-danger'
    };
    return map[status?.toLowerCase()] || 'badge-secondary';
  }
}
