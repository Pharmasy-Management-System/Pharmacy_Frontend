import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
 
@Injectable({ providedIn: 'root' })
export class LoyaltyService {
  private url = `${environment.apiUrl}/loyalty`;
 
  constructor(private http: HttpClient) {}
 
  getSummary(): Observable<any> {
    return this.http.get(`${this.url}/summary`);
  }
 
  redeemPoints(points: number, orderId: number): Observable<any> {
    return this.http.post(`${this.url}/redeem`, { points, orderId });
  }
}
