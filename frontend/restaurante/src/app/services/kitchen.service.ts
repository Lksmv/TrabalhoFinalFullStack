import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class KitchenService {
  private base = 'http://localhost:8081/api/kitchen';

  constructor(private http: HttpClient) {}

  getOrders(onlyPending = false) {
    const url = `${this.base}/orders?onlyPending=${onlyPending}`;
    return this.http.get<any[]>(url);
  }

  updateStatus(orderId: number, status: string) {
    const url = `${this.base}/orders/${orderId}/status?status=${status}`;
    return this.http.put<any>(url, {});
  }
}
