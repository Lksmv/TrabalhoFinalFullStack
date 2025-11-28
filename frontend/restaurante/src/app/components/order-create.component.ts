import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService } from '../services/order.service';
import { ProductService } from '../services/product.service';
import { NotificationService } from '../services/notification.service';

interface CartItem {
  product: any;
  quantity: number;
}

@Component({
  selector: 'app-order-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [`
    :host {
      display: block;
      padding: 2rem;
      max-width: 1600px;
      margin: 0 auto;
    }
    .page-layout {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 2rem;
    }
    @media (max-width: 1024px) {
      .page-layout {
        grid-template-columns: 1fr;
      }
    }
    .page-header {
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #e5e7eb;
    }
    h1 {
      margin: 0 0 0.5rem 0;
      font-size: 2rem;
      color: #111827;
    }
    .subtitle {
      margin: 0;
      color: #6b7280;
      font-size: 0.95rem;
    }
    .products-section {
      flex: 1;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .product-card {
      background: white;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      padding: 1.5rem;
      transition: all 0.2s;
      cursor: pointer;
    }
    .product-card:hover {
      border-color: #3b82f6;
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
      transform: translateY(-2px);
    }
    .product-card.unavailable {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .product-card.unavailable:hover {
      border-color: #e5e7eb;
      box-shadow: none;
      transform: none;
    }
    .product-name {
      font-size: 1.25rem;
      font-weight: 700;
      color: #111827;
      margin: 0 0 0.5rem 0;
    }
    .product-category {
      font-size: 0.875rem;
      color: #6b7280;
      margin-bottom: 0.5rem;
    }
    .product-description {
      font-size: 0.95rem;
      color: #374151;
      margin-bottom: 1rem;
      min-height: 40px;
    }
    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .product-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: #10b981;
    }
    .btn-add {
      padding: 0.625rem 1.25rem;
      background: #3b82f6;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-add:hover {
      background: #2563eb;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
    }
    .btn-add:disabled {
      background: #9ca3af;
      cursor: not-allowed;
      transform: none;
    }
    .cart-section {
      position: sticky;
      top: 80px;
      height: fit-content;
    }
    .cart-card {
      background: white;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      padding: 1.5rem;
    }
    .cart-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #e5e7eb;
    }
    .cart-header h2 {
      margin: 0;
      font-size: 1.5rem;
      color: #111827;
    }
    .cart-badge {
      background: #3b82f6;
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.875rem;
      font-weight: 700;
    }
    .cart-empty {
      text-align: center;
      padding: 2rem 1rem;
      color: #6b7280;
    }
    .cart-empty i {
      font-size: 3rem;
      color: #d1d5db;
      margin-bottom: 1rem;
    }
    .cart-items {
      margin-bottom: 1.5rem;
    }
    .cart-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background: #f9fafb;
      border-radius: 8px;
      margin-bottom: 0.75rem;
    }
    .cart-item-info {
      flex: 1;
    }
    .cart-item-name {
      font-weight: 700;
      color: #111827;
      margin-bottom: 0.25rem;
    }
    .cart-item-price {
      color: #6b7280;
      font-size: 0.875rem;
    }
    .cart-item-controls {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .qty-control {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .qty-btn {
      width: 32px;
      height: 32px;
      border: none;
      background: #3b82f6;
      color: white;
      border-radius: 6px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .qty-btn:hover {
      background: #2563eb;
    }
    .qty-value {
      font-weight: 700;
      min-width: 30px;
      text-align: center;
    }
    .btn-remove {
      background: #ef4444;
      color: white;
      border: none;
      padding: 0.5rem;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-remove:hover {
      background: #dc2626;
    }
    .cart-total {
      padding: 1rem;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      border-radius: 8px;
      color: white;
      margin-bottom: 1rem;
    }
    .cart-total-label {
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 0.25rem;
    }
    .cart-total-value {
      font-size: 2rem;
      font-weight: 800;
    }
    .customer-form {
      margin-bottom: 1rem;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    .form-group label {
      display: block;
      font-weight: 600;
      color: #374151;
      margin-bottom: 0.5rem;
    }
    .form-group input {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 1rem;
    }
    .form-group input:focus {
      outline: none;
      border-color: #3b82f6;
    }
    .btn-order {
      width: 100%;
      padding: 1rem;
      background: #3b82f6;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 700;
      font-size: 1.1rem;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-order:hover:not(:disabled) {
      background: #2563eb;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
    }
    .btn-order:disabled {
      background: #9ca3af;
      cursor: not-allowed;
    }
    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      color: #6b7280;
    }
    .empty-state i {
      font-size: 3rem;
      color: #d1d5db;
      margin-bottom: 1rem;
    }
  `],
  template: `
    <div class="page-header">
      <h1>Cardápio</h1>
      <p class="subtitle">Escolha seus produtos e faça seu pedido</p>
    </div>

    <div class="page-layout">
      <!-- Produtos -->
      <div class="products-section">
        <div *ngIf="loading" class="empty-state">
          <i class="fa-solid fa-spinner fa-spin"></i>
          <p>Carregando cardápio...</p>
        </div>

        <div *ngIf="!loading && products.length === 0" class="empty-state">
          <i class="fa-solid fa-box-open"></i>
          <p>Nenhum produto disponível no momento</p>
        </div>

        <div class="products-grid" *ngIf="!loading && products.length > 0">
          <div class="product-card" 
               *ngFor="let product of products"
               [class.unavailable]="!product.available"
               (click)="product.available && addToCart(product)">
            <h3 class="product-name">{{ product.name }}</h3>
            <div class="product-category">{{ product.category || 'Sem categoria' }}</div>
            <div class="product-description">{{ product.description || 'Sem descrição' }}</div>
            <div class="product-footer">
              <div class="product-price">R$ {{ product.price?.toFixed(2) }}</div>
              <button class="btn-add" 
                      [disabled]="!product.available"
                      (click)="$event.stopPropagation(); addToCart(product)">
                <i class="fa-solid fa-plus"></i>
                Adicionar
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Pedido -->
      <div class="cart-section">
        <div class="cart-card">
          <div class="cart-header">
            <i class="fa-solid fa-shopping-cart" style="font-size: 1.5rem; color: #3b82f6;"></i>
            <h2>Pedido</h2>
            <span class="cart-badge" *ngIf="cart.length > 0">{{ getTotalItems() }}</span>
          </div>

          <div *ngIf="cart.length === 0" class="cart-empty">
            <i class="fa-solid fa-cart-plus"></i>
            <p>Seu Pedido está vazio</p>
            <p style="font-size: 0.875rem;">Adicione produtos do cardápio</p>
          </div>

          <div *ngIf="cart.length > 0">
            <div class="cart-items">
              <div class="cart-item" *ngFor="let item of cart">
                <div class="cart-item-info">
                  <div class="cart-item-name">{{ item.product.name }}</div>
                  <div class="cart-item-price">R$ {{ item.product.price?.toFixed(2) }} cada</div>
                </div>
                <div class="cart-item-controls">
                  <div class="qty-control">
                    <button class="qty-btn" (click)="decreaseQuantity(item)">
                      <i class="fa-solid fa-minus"></i>
                    </button>
                    <span class="qty-value">{{ item.quantity }}</span>
                    <button class="qty-btn" (click)="increaseQuantity(item)">
                      <i class="fa-solid fa-plus"></i>
                    </button>
                  </div>
                  <button class="btn-remove" (click)="removeFromCart(item)" title="Remover">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>

            <div class="cart-total">
              <div class="cart-total-label">Total do Pedido</div>
              <div class="cart-total-value">R$ {{ getTotal().toFixed(2) }}</div>
            </div>

            <div class="customer-form">
              <div class="form-group">
                <label>Nome do Cliente *</label>
                <input type="text" 
                       [(ngModel)]="customerName" 
                       placeholder="Digite seu nome"
                       (keyup.enter)="finishOrder()" />
              </div>
              <div class="form-group">
                <label>Mesa (opcional)</label>
                <input type="text" 
                       [(ngModel)]="customerTable" 
                       placeholder="Número da mesa" />
              </div>
              <div class="form-group">
                <label>Observações (opcional)</label>
                <input type="text" 
                       [(ngModel)]="observations" 
                       placeholder="Alguma observação sobre o pedido?" />
              </div>
            </div>

            <button class="btn-order" 
                    (click)="finishOrder()"
                    [disabled]="submitting || !customerName">
              <i class="fa-solid" [class.fa-paper-plane]="!submitting" [class.fa-spinner]="submitting" [class.fa-spin]="submitting"></i>
              {{ submitting ? 'Enviando...' : 'Finalizar Pedido' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class OrderCreateComponent implements OnInit {
  products: any[] = [];
  cart: CartItem[] = [];
  loading = false;
  submitting = false;
  customerName = '';
  customerTable = '';
  observations = '';

  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    private notificationService: NotificationService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAll().subscribe({
      next: (products) => {
        this.products = (products || []).filter(p => p.available);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao carregar produtos:', err);
        this.notificationService.error('Erro ao carregar cardápio');
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  addToCart(product: any): void {
    const existing = this.cart.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({ product, quantity: 1 });
    }
    this.notificationService.success(`${product.name} adicionado ao Pedido`);
    this.cdr.detectChanges();
  }

  increaseQuantity(item: CartItem): void {
    item.quantity++;
    this.cdr.detectChanges();
  }

  decreaseQuantity(item: CartItem): void {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      this.removeFromCart(item);
    }
    this.cdr.detectChanges();
  }

  removeFromCart(item: CartItem): void {
    this.cart = this.cart.filter(i => i !== item);
    this.notificationService.info(`${item.product.name} removido do pedido`);
    this.cdr.detectChanges();
  }

  getTotalItems(): number {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotal(): number {
    return this.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }

  finishOrder(): void {
    if (!this.customerName) {
      this.notificationService.warning('Por favor, informe seu nome');
      return;
    }

    if (this.cart.length === 0) {
      this.notificationService.warning('Adicione produtos ao pedido');
      return;
    }

    this.submitting = true;

    const payload = {
      customerName: this.customerName,
      customerTable: this.customerTable || null,
      observations: this.observations || null,
      items: this.cart.map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      }))
    };

    this.orderService.create(payload).subscribe({
      next: (response) => {
        this.notificationService.success(`Pedido #${response.id} criado com sucesso!`);
        this.cart = [];
        this.customerName = '';
        this.customerTable = '';
        this.observations = '';
        this.submitting = false;
        this.cdr.detectChanges();
        
        setTimeout(() => {
          this.router.navigate(['/orders']);
        }, 2000);
      },
      error: (err) => {
        console.error('Erro ao criar pedido:', err);
        this.notificationService.error('Erro ao criar pedido. Tente novamente.');
        this.submitting = false;
        this.cdr.detectChanges();
      }
    });
  }
}
