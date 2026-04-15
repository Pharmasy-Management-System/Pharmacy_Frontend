import { Component, OnInit } from '@angular/core';
import { Prescription, PrescriptionService } from 'src/app/core/services/prescription.service';

@Component({
  selector: 'app-admin-prescriptions',
  templateUrl: './admin-prescriptions.component.html',
  styleUrls: ['./admin-prescriptions.component.scss']
})
export class AdminPrescriptionsComponent implements OnInit {
  prescriptions: Prescription[] = [];
  filteredPrescriptions: Prescription[] = [];
  selectedStatus = 'Pending';
  isLoading = false;
  selectedPrescription: Prescription | null = null;
  adminNotes = '';
  actionStatus = '';
  isProcessing = false;
 
  constructor(private prescriptionService: PrescriptionService) {}
 
  ngOnInit(): void { this.loadPrescriptions(); }
 
  loadPrescriptions(): void {
    this.isLoading = true;
    this.prescriptionService.getAllPrescriptions(this.selectedStatus).subscribe({
      next: (res) => {
        this.prescriptions = res.data;
        this.filteredPrescriptions = res.data;
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }
 
  onFilterChange(status: string): void {
    this.selectedStatus = status;
    this.loadPrescriptions();
  }
 
  openReview(prescription: Prescription): void {
    this.selectedPrescription = prescription;
    this.adminNotes = prescription.adminNotes || '';
    this.actionStatus = '';
  }
 
  closeModal(): void { this.selectedPrescription = null; }
 
  reviewPrescription(status: 'approved' | 'rejected'): void {
    if (!this.selectedPrescription) return;
    this.isProcessing = true;
    this.prescriptionService.reviewPrescription(
      this.selectedPrescription.id, status, this.adminNotes
    ).subscribe({
      next: () => {
        this.isProcessing = false;
        this.actionStatus = status === 'approved' ? 'success' : 'rejected';
        setTimeout(() => { this.closeModal(); this.loadPrescriptions(); }, 1500);
      },
      error: () => { this.isProcessing = false; }
    });
  }
 
  getStatusBadge(status: string): string {
    const map: Record<string, string> = {
      Pending: 'badge-warning', Approved: 'badge-success',
      Rejected: 'badge-danger', Expired: 'badge-secondary'
    };
    return map[status] || 'badge-secondary';
  }
}
