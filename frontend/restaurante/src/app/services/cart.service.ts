import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private itemsKey = 'cart_items';
  private _count = new BehaviorSubject<number>(0);
  public count$ = this._count.asObservable();

  constructor() {
    const current = this.loadItems();
    this._count.next(current.length);
  }

  private loadItems(): any[] {
    try {
      const raw = localStorage.getItem(this.itemsKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveItems(items: any[]) {
    localStorage.setItem(this.itemsKey, JSON.stringify(items));
    this._count.next(items.length);
  }

  addItem(item: any) {
    const items = this.loadItems();
    items.push(item);
    this.saveItems(items);
  }

  clear() {
    this.saveItems([]);
  }
}
