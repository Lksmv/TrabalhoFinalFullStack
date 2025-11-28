import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private base = 'http://localhost:8080/api/orders';
  public orderCreated$ = new Subject<any>();

  constructor(private http: HttpClient) {}

  create(order: any) {
    return this.http.post<any>(this.base, order).pipe(
      tap(response => this.orderCreated$.next(response))
    );
  }

  getAll() {
    return this.http.get<any[]>(this.base);
  }

  getById(id: number) {
    return this.http.get<any>(`${this.base}/${id}`);
  }
}
