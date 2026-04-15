import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
 
export interface Prescription {
  id: number;
  userId: number;
  userName: string;
  originalFilename: string;
  doctorName?: string;
  patientName?: string;
  issuedDate?: string;
  expiryDate?: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Expired';
  adminNotes?: string;
  uploadedAt: string;
  reviewedAt?: string;
}
 
@Injectable({ providedIn: 'root' })
export class PrescriptionService {
  private url = `${environment.apiUrl}/prescription`;
 
  constructor(private http: HttpClient) {}
 
  upload(file: File, data: any): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    Object.keys(data).forEach(k => { if (data[k]) formData.append(k, data[k]); });
    return this.http.post(`${this.url}/upload`, formData);
  }
 
  getMyPrescriptions(): Observable<any> {
    return this.http.get(`${this.url}/my`);
  }
 
  getAllPrescriptions(status?: string): Observable<any> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    return this.http.get(this.url, { params });
  }
 
  reviewPrescription(id: number, status: string, notes?: string): Observable<any> {
    return this.http.put(`${this.url}/${id}/review`, { status, adminNotes: notes });
  }
 
  deletePrescription(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
