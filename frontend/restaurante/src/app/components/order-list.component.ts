import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [`
    :host {
      display: block;
      padding: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #e5e7eb;
    }
    h1 {
      margin: 0;
      font-size: 2rem;
      color: #111827;
    }
    .subtitle {
      margin: 0.25rem 0 0 0;
      color: #6b7280;
      font-size: 0.95rem;
    }
    .filters-bar {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }
    .chip {
      padding: 0.6rem 1.25rem;
      border: 2px solid #e5e7eb;
      background: white;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    .chip:hover {
      border-color: #3b82f6;
      background: #eff6ff;
    }
    .chip.active {
      background: #3b82f6;
      color: white;
      border-color: #3b82f6;
    }
    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .order-card {
      background: white;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      padding: 1.5rem;
      transition: all 0.2s;
      display: grid;
      grid-template-columns: auto 1fr auto auto;
      gap: 1.5rem;
      align-items: center;
    }
    .order-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .order-id {
      font-size: 1.5rem;
      font-weight: 700;
      color: #3b82f6;
    }
    .order-info h3 {
      margin: 0 0 0.25rem 0;
      font-size: 1.1rem;
      color: #111827;
    }
    .order-info .details {
      color: #6b7280;
      font-size: 0.875rem;
    }
    .status-badge {
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      white-space: nowrap;
    }
    .status-badge.pending {
      background: #fef3c7;
      color: #92400e;
    }
    .status-badge.preparing {
      background: #dbeafe;
      color: #1e40af;
    }
    .status-badge.ready {
      background: #d1fae5;
      color: #065f46;
    }
    .status-badge.delivered {
      background: #e5e7eb;
      color: #374151;
    }
    .order-actions {
      display: flex;
      gap: 0.5rem;
    }
    .btn-icon {
      padding: 0.6rem;
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      background: #3b82f6;
      color: white;
    }
    .btn-icon:hover {
      background: #2563eb;
      transform: translateY(-1px);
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

    /* Modal Styles */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      animation: fadeIn 0.2s;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .modal {
      background: white;
      border-radius: 16px;
      width: 90%;
      max-width: 700px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: slideUp 0.3s;
    }
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .modal-header {
      padding: 2rem;
      border-bottom: 2px solid #e5e7eb;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 16px 16px 0 0;
    }
    .modal-header h2 {
      margin: 0;
      font-size: 1.75rem;
    }
    .modal-close {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
      width: 36px;
      height: 36px;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .modal-close:hover {
      background: rgba(255, 255, 255, 0.3);
    }
    .modal-body {
      padding: 2rem;
    }
    .order-detail-section {
      margin-bottom: 2rem;
    }
    .order-detail-section h3 {
      margin: 0 0 1rem 0;
      color: #374151;
      font-size: 1.1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .order-detail-section h3 i {
      color: #3b82f6;
    }
    .detail-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      background: #f9fafb;
      padding: 1.5rem;
      border-radius: 12px;
    }
    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    .detail-label {
      font-size: 0.875rem;
      color: #6b7280;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .detail-value {
      font-size: 1.1rem;
      color: #111827;
      font-weight: 600;
    }
    .items-table {
      width: 100%;
      border-collapse: collapse;
    }
    .items-table th {
      text-align: left;
      padding: 0.75rem;
      background: #f3f4f6;
      color: #374151;
      font-weight: 700;
      font-size: 0.875rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .items-table td {
      padding: 1rem 0.75rem;
      border-bottom: 1px solid #e5e7eb;
      color: #1f2937;
    }
    .items-table tr:last-child td {
      border-bottom: none;
    }
    .item-name {
      font-weight: 600;
      color: #111827;
    }
    .item-qty {
      text-align: center;
      background: #eff6ff;
      padding: 0.25rem 0.75rem;
      border-radius: 8px;
      font-weight: 700;
      color: #1e40af;
    }
    .item-price {
      text-align: right;
      font-weight: 600;
      color: #059669;
    }
    .order-total {
      margin-top: 1.5rem;
      padding: 1.5rem;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      border-radius: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: white;
    }
    .order-total-label {
      font-size: 1.1rem;
      font-weight: 700;
    }
    .order-total-value {
      font-size: 2rem;
      font-weight: 800;
    }
  `],
  template: `
    <div class="page-header">
      <div>
        <h1>Pedidos</h1>
        <p class="subtitle">Gerencie todos os pedidos do restaurante</p>
      </div>
    </div>

    <div class="filters-bar">
      <button class="chip" [class.active]="filterStatus === 'all'" (click)="setFilter('all')">
        Todos ({{ orders.length }})
      </button>
      <button class="chip" [class.active]="filterStatus === 'PENDENTE'" (click)="setFilter('PENDENTE')">
        Aguardando ({{ getCountByStatus('PENDENTE') }})
      </button>
      <button class="chip" [class.active]="filterStatus === 'EM_PREPARO'" (click)="setFilter('EM_PREPARO')">
        Em Preparo ({{ getCountByStatus('EM_PREPARO') }})
      </button>
      <button class="chip" [class.active]="filterStatus === 'PRONTO'" (click)="setFilter('PRONTO')">
        Pronto ({{ getCountByStatus('PRONTO') }})
      </button>
      <button class="chip" [class.active]="filterStatus === 'ENTREGUE'" (click)="setFilter('ENTREGUE')">
        Entregue ({{ getCountByStatus('ENTREGUE') }})
      </button>
    </div>

    <div *ngIf="loading" class="empty-state">
      <i class="fa-solid fa-spinner fa-spin"></i>
      <p>Carregando pedidos...</p>
    </div>

    <div *ngIf="!loading && filteredOrders.length === 0" class="empty-state">
      <i class="fa-solid fa-receipt"></i>
      <p>Nenhum pedido encontrado</p>
    </div>

    <div class="orders-list" *ngIf="!loading && filteredOrders.length > 0">
      <div class="order-card" *ngFor="let order of filteredOrders">
        <div class="order-id">#{{ order.id }}</div>
        
        <div class="order-info">
          <h3>{{ order.customerName }}</h3>
          <div class="details">
            {{ order.items?.length || 0 }} item(ns) • R$ {{ order.totalPrice?.toFixed(2) }}
          </div>
        </div>

        <span class="status-badge" 
              [class.pending]="order.status === 'PENDENTE'"
              [class.preparing]="order.status === 'EM_PREPARO'"
              [class.ready]="order.status === 'PRONTO'"
              [class.delivered]="order.status === 'ENTREGUE'">
          {{ getStatusLabel(order.status) }}
        </span>

        <div class="order-actions">
          <button class="btn-icon" (click)="viewOrder(order)" title="Ver detalhes">
            <i class="fa-solid fa-eye"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Modal de Detalhes do Pedido -->
    <div class="modal-overlay" *ngIf="showOrderModal" (click)="closeOrderModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Pedido #{{ selectedOrder?.id }}</h2>
          <button class="modal-close" (click)="closeOrderModal()">
            <i class="fa-solid fa-times"></i>
          </button>
        </div>

        <div class="modal-body" *ngIf="selectedOrder">
          <!-- Informações do Cliente -->
          <div class="order-detail-section">
            <h3>
              <i class="fa-solid fa-user"></i>
              Informações do Cliente
            </h3>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label">Cliente</span>
                <span class="detail-value">{{ selectedOrder.customerName }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Mesa</span>
                <span class="detail-value">{{ selectedOrder.customerTable || 'N/A' }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Status</span>
                <span class="status-badge" 
                      [class.pending]="selectedOrder.status === 'PENDENTE'"
                      [class.preparing]="selectedOrder.status === 'EM_PREPARO'"
                      [class.ready]="selectedOrder.status === 'PRONTO'"
                      [class.delivered]="selectedOrder.status === 'ENTREGUE'">
                  {{ getStatusLabel(selectedOrder.status) }}
                </span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Data</span>
                <span class="detail-value">{{ selectedOrder.createdAt || 'Agora' }}</span>
              </div>
            </div>
          </div>

          <!-- Itens do Pedido -->
          <div class="order-detail-section">
            <h3>
              <i class="fa-solid fa-utensils"></i>
              Itens do Pedido
            </h3>
            <table class="items-table">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th style="text-align: center;">Qtd</th>
                  <th style="text-align: right;">Preço Unit.</th>
                  <th style="text-align: right;">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let item of selectedOrder.items">
                  <td class="item-name">{{ item.productName }}</td>
                  <td style="text-align: center;">
                    <span class="item-qty">{{ item.quantity }}</span>
                  </td>
                  <td class="item-price">R$ {{ item.unitPrice?.toFixed(2) }}</td>
                  <td class="item-price">R$ {{ (item.quantity * item.unitPrice)?.toFixed(2) }}</td>
                </tr>
              </tbody>
            </table>

            <div class="order-total">
              <span class="order-total-label">Total do Pedido</span>
              <span class="order-total-value">R$ {{ selectedOrder.totalValue?.toFixed(2) }}</span>
            </div>
          </div>

          <!-- Observações -->
          <div class="order-detail-section" *ngIf="selectedOrder.observations">
            <h3>
              <i class="fa-solid fa-comment"></i>
              Observações
            </h3>
            <div style="background: #fef3c7; padding: 1rem; border-radius: 8px; color: #92400e;">
              {{ selectedOrder.observations }}
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class OrderListComponent implements OnInit {
  orders: any[] = [];
  filteredOrders: any[] = [];
  loading = false;
  error = false;
  filterStatus: string = 'all';
  showOrderModal = false;
  selectedOrder: any = null;

  constructor(private orderService: OrderService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.orderService.getAll().subscribe({
      next: (orders) => { 
        this.orders = orders || []; 
        this.applyFilter();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => { 
        this.error = true; 
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  setFilter(status: string): void {
    this.filterStatus = status;
    this.applyFilter();
  }

  applyFilter(): void {
    if (this.filterStatus === 'all') {
      this.filteredOrders = [...this.orders];
    } else {
      this.filteredOrders = this.orders.filter(o => o.status === this.filterStatus);
    }
  }

  getCountByStatus(status: string): number {
    return this.orders.filter(o => o.status === status).length;
  }

  getStatusLabel(status: string): string {
    const labels: any = {
      'PENDENTE': 'Aguardando',
      'EM_PREPARO': 'Em Preparo',
      'PRONTO': 'Pronto',
      'ENTREGUE': 'Entregue'
    };
    return labels[status] || status;
  }

  viewOrder(order: any): void {
    this.selectedOrder = order;
    this.showOrderModal = true;
  }

  closeOrderModal(): void {
    this.showOrderModal = false;
    this.selectedOrder = null;
  }
}
