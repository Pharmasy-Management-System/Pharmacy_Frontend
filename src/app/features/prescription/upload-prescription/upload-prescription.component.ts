import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PrescriptionService } from '../../../core/services/prescription.service';
 
@Component({
  selector: 'app-upload-prescription',
  templateUrl: './upload-prescription.component.html',
  styleUrls: ['./upload-prescription.component.scss']
})
export class UploadPrescriptionComponent implements OnInit {
  form!: FormGroup;
  selectedFile: File | null = null;
  filePreview: string | null = null;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  dragOver = false;
 
  readonly maxFileSizeMB = 10;
  readonly allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
 
  constructor(
    private fb: FormBuilder,
    private prescriptionService: PrescriptionService,
    private router: Router
  ) {}
 
  ngOnInit(): void {
    this.form = this.fb.group({
      doctorName: ['', [Validators.maxLength(255)]],
      patientName: ['', [Validators.maxLength(255)]],
      issuedDate: [''],
      expiryDate: [''],
      orderId: [null]
    });
  }
 
  onDragOver(e: DragEvent): void {
    e.preventDefault();
    this.dragOver = true;
  }
 
  onDragLeave(): void { this.dragOver = false; }
 
  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.dragOver = false;
    const file = e.dataTransfer?.files[0];
    if (file) this.processFile(file);
  }
 
  onFileSelected(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files?.length) this.processFile(input.files[0]);
  }
 
  processFile(file: File): void {
    this.errorMessage = '';
    if (!this.allowedTypes.includes(file.type)) {
      this.errorMessage = 'Only JPG, PNG, and PDF files are allowed.';
      return;
    }
    if (file.size > this.maxFileSizeMB * 1024 * 1024) {
      this.errorMessage = `File size must not exceed ${this.maxFileSizeMB}MB.`;
      return;
    }
    this.selectedFile = file;
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (ev) => this.filePreview = ev.target?.result as string;
      reader.readAsDataURL(file);
    } else {
      this.filePreview = 'pdf';
    }
  }
 
  removeFile(): void {
    this.selectedFile = null;
    this.filePreview = null;
  }
 
  onSubmit(): void {
    if (!this.selectedFile) {
      this.errorMessage = 'Please select a prescription file.';
      return;
    }
    if (this.form.invalid) return;
 
    this.isLoading = true;
    this.errorMessage = '';
 
    this.prescriptionService.upload(this.selectedFile, this.form.value).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = 'Prescription uploaded successfully! Our team will review it shortly.';
        setTimeout(() => this.router.navigate(['/prescriptions/my']), 2500);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Upload failed. Please try again.';
      }
    });
  }
 
  get fileSizeDisplay(): string {
    if (!this.selectedFile) return '';
    const kb = this.selectedFile.size / 1024;
    return kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb.toFixed(0)} KB`;
  }
}
