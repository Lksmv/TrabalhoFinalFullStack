import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private base = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.base);
  }

  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.base}/${id}`);
  }

  create(product: any): Observable<any> {
    return this.http.post<any>(this.base, product);
  }

  update(id: number, product: any): Observable<any> {
    return this.http.put<any>(`${this.base}/${id}`, product);
  }

  toggleAvailability(id: number): Observable<any> {
    return this.http.patch<any>(`${this.base}/${id}/toggle-availability`, {});
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.base}/${id}`);
  }
}
