import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
 
export interface CreateReviewDto {
  medicineId: number;
  orderId?: number;
  rating: number;
  title?: string;
  comment?: string;
}
 
@Injectable({ providedIn: 'root' })
export class ReviewService {
  private url = `${environment.apiUrl}/review`;
 
  constructor(private http: HttpClient) {}
 
  createReview(dto: CreateReviewDto): Observable<any> {
    return this.http.post(this.url, dto);
  }
 
  getMedicineReviews(medicineId: number): Observable<any> {
    return this.http.get(`${this.url}/medicine/${medicineId}`);
  }
 
  getMyReviews(): Observable<any> {
    return this.http.get(`${this.url}/my`);
  }
 
  markHelpful(reviewId: number): Observable<any> {
    return this.http.post(`${this.url}/${reviewId}/helpful`, {});
  }
 
  deleteReview(reviewId: number): Observable<any> {
    return this.http.delete(`${this.url}/${reviewId}`);
  }
}
