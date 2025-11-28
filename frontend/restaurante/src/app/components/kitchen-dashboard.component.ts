import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, interval } from 'rxjs';
import { takeWhile } from 'rxjs/operators';
import { OrderService } from '../services/order.service';
import { KitchenService } from '../services/kitchen.service';
import { NotificationService } from '../services/notification.service';

interface KitchenOrder {
  id: number;
  orderId?: number;
  status: string;
  itemsJson?: string;
  items?: any[];
  totalValue?: number;
  customerName?: string;
  customerTable?: string;
  observations?: string;
  createdAt?: string;
}

@Component({
  selector: 'app-kitchen-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div>
        <h1>Cozinha</h1>
        <p class="subtitle">Dashboard de preparação de pedidos</p>
      </div>
    </div>

    <div class="stats">
      <div class="stat-card yellow">
        <div class="stat-value">{{ getPendingCount() }}</div>
        <div class="stat-label">Aguardando</div>
      </div>
      <div class="stat-card blue">
        <div class="stat-value">{{ getPreparingCount() }}</div>
        <div class="stat-label">Em Preparo</div>
      </div>
    </div>

    <div *ngIf="loading" class="empty-state">
      <p>Carregando pedidos...</p>
    </div>

    <div *ngIf="!loading && orders.length === 0" class="empty-state">
      <p>Nenhum pedido na fila!</p>
    </div>

    <div class="orders-grid" *ngIf="!loading && orders.length > 0">
      <div class="kitchen-card" 
           *ngFor="let order of orders" 
           [class.yellow]="order.status === 'PENDENTE'" 
           [class.blue]="order.status === 'EM_PREPARO'" 
           (click)="openOrderDetails(order)">
        <div class="card-header">
          <div class="order-number">#{{ order.orderId || order.id }}</div>
          <span class="status-badge" 
                [class.yellow]="order.status === 'PENDENTE'" 
                [class.blue]="order.status === 'EM_PREPARO'">
            {{ getStatusLabel(order.status) }}
          </span>
        </div>
        <div class="customer-name">{{ order.customerName }}</div>
        <div class="order-summary">
          <span>{{ getItemsCount(order) }} item(s)</span>
          <span>{{ formatPrice(order.totalValue) }}</span>
        </div>
        <div class="order-items" style="margin-top:0.75rem; color:#4b5563; font-size:0.9rem;">
          {{ getOrderItemsInline(order) }}
        </div>
        <div style="display:flex; gap:0.5rem; margin-top:0.75rem;">
          <button class="btn" 
                  *ngIf="order.status === 'PENDENTE'" 
                  (click)="$event.stopPropagation(); startPreparingOrder(order)">
            Iniciar
          </button>
          <button class="btn" 
                  *ngIf="order.status === 'EM_PREPARO'" 
                  (click)="$event.stopPropagation(); markReadyOrder(order)">
            Pronto
          </button>
        </div>
      </div>
    </div>

    <div class="modal-overlay" *ngIf="showModal" (click)="closeModal()">
      <div class="modal-container" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Pedido #{{ selectedOrder?.orderId || selectedOrder?.id }}</h2>
          <button class="modal-close" (click)="closeModal()">×</button>
        </div>
        <div class="modal-body">
          <div class="section">
            <h3>Informações do Cliente</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Cliente</span>
                <span class="info-value">{{ selectedOrder?.customerName }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Mesa</span>
                <span class="info-value">{{ selectedOrder?.customerTable || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Status</span>
                <span class="status-badge" 
                      [class.yellow]="selectedOrder?.status === 'PENDENTE'" 
                      [class.blue]="selectedOrder?.status === 'EM_PREPARO'">
                  {{ getStatusLabel(selectedOrder?.status) }}
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">Horário</span>
                <span class="info-value">{{ selectedOrder?.createdAt || 'Agora' }}</span>
              </div>
            </div>
          </div>
          <div class="section">
            <h3>Itens para Preparar</h3>
            <table class="items-table">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th style="text-align: center;">Quantidade</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let item of getOrderItems(selectedOrder)">
                  <td class="item-name">
                    {{ item.productName || item.name || item.product?.name || 'Item' }}
                  </td>
                  <td style="text-align: center;">
                    <span class="item-qty">{{ item.quantity || 1 }}x</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <div class="total-card">
              <span class="total-label">Total do Pedido</span>
              <span class="total-value">{{ formatPrice(selectedOrder?.totalValue) }}</span>
            </div>
          </div>
          <div class="section" *ngIf="selectedOrder?.observations">
            <h3>Observações</h3>
            <div class="observations-box">
              <strong>Atenção:</strong> {{ selectedOrder?.observations }}
            </div>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-start" 
                  *ngIf="selectedOrder?.status === 'PENDENTE'" 
                  (click)="startPreparing()">
            Iniciar Preparo
          </button>
          <button class="btn btn-finish" 
                  *ngIf="selectedOrder?.status === 'EM_PREPARO'" 
                  (click)="markReady()">
            Marcar como Pronto
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; padding: 2rem; max-width: 1600px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 2px solid #e5e7eb; }
    h1 { margin: 0; font-size: 2rem; color: #111827; }
    .subtitle { margin: 0.25rem 0 0 0; color: #6b7280; font-size: 0.95rem; }
    .stats { display: flex; gap: 1.5rem; margin-bottom: 2rem; }
    .stat-card { background: white; border: 2px solid #e5e7eb; border-radius: 12px; padding: 1.25rem 1.75rem; flex: 1; text-align: center; }
    .stat-card.yellow { border-color: #fbbf24; background: #fef3c7; }
    .stat-card.blue { border-color: #3b82f6; background: #dbeafe; }
    .stat-value { font-size: 2.5rem; font-weight: 800; color: #111827; line-height: 1; }
    .stat-label { font-size: 0.875rem; font-weight: 600; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 0.5rem; }
    .orders-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
    .kitchen-card { background: white; border: 3px solid; border-radius: 12px; padding: 1.5rem; cursor: pointer; transition: all 0.2s; }
    .kitchen-card:hover { box-shadow: 0 6px 20px rgba(0,0,0,0.15); transform: translateY(-3px); }
    .kitchen-card.yellow { border-color: #fbbf24; background: linear-gradient(to bottom, #fffbeb, white); }
    .kitchen-card.blue { border-color: #3b82f6; background: linear-gradient(to bottom, #eff6ff, white); }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 2px solid #f3f4f6; }
    .order-number { font-size: 1.75rem; font-weight: 800; color: #3b82f6; }
    .status-badge { padding: 0.4rem 0.9rem; border-radius: 20px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
    .status-badge.yellow { background: #fbbf24; color: #78350f; }
    .status-badge.blue { background: #3b82f6; color: white; }
    .customer-name { font-size: 1.15rem; font-weight: 600; color: #111827; margin-bottom: 0.5rem; }
    .order-summary { color: #6b7280; font-size: 0.9rem; display: flex; align-items: center; gap: 1rem; }
    .empty-state { text-align: center; padding: 4rem 2rem; color: #6b7280; }
    .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.7); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 2rem; animation: fadeIn 0.2s; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    .modal-container { background: white; border-radius: 16px; max-width: 700px; width: 100%; max-height: 90vh; overflow-y: auto; animation: slideUp 0.3s; }
    @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    .modal-header { padding: 2rem; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 16px 16px 0 0; }
    .modal-header h2 { margin: 0; font-size: 1.75rem; }
    .modal-close { background: rgba(255, 255, 255, 0.2); border: none; color: white; width: 36px; height: 36px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; font-size: 1.2rem; }
    .modal-close:hover { background: rgba(255, 255, 255, 0.3); }
    .modal-body { padding: 2rem; }
    .section { margin-bottom: 2rem; }
    .section h3 { margin: 0 0 1rem 0; color: #374151; font-size: 1.1rem; display: flex; align-items: center; gap: 0.5rem; }
    .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; background: #f9fafb; padding: 1.5rem; border-radius: 12px; }
    .info-item { display: flex; flex-direction: column; gap: 0.25rem; }
    .info-label { font-size: 0.875rem; color: #6b7280; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
    .info-value { font-size: 1.1rem; color: #111827; font-weight: 600; }
    .items-table { width: 100%; border-collapse: collapse; background: white; border-radius: 12px; overflow: hidden; }
    .items-table th { text-align: left; padding: 0.875rem; background: #f3f4f6; color: #374151; font-weight: 700; font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.5px; }
    .items-table td { padding: 1rem 0.875rem; border-bottom: 1px solid #e5e7eb; color: #1f2937; }
    .items-table tr:last-child td { border-bottom: none; }
    .item-name { font-weight: 600; color: #111827; font-size: 1rem; }
    .item-qty { text-align: center; background: #eff6ff; padding: 0.35rem 0.85rem; border-radius: 8px; font-weight: 700; color: #1e40af; display: inline-block; }
    .total-card { margin-top: 1.5rem; padding: 1.5rem; background: linear-gradient(135deg, #10b981 0%, #059669 100%); border-radius: 12px; color: white; display: flex; justify-content: space-between; align-items: center; }
    .total-label { font-size: 1rem; font-weight: 600; }
    .total-value { font-size: 2rem; font-weight: 800; }
    .observations-box { background: #fef3c7; padding: 1.25rem; border-radius: 8px; color: #92400e; border-left: 4px solid #fbbf24; font-size: 0.95rem; }
    .modal-actions { padding: 0 2rem 2rem 2rem; display: flex; gap: 1rem; }
    .btn { flex: 1; padding: 1rem 1.5rem; border: none; border-radius: 10px; font-weight: 700; font-size: 1rem; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 0.75rem; }
    .btn-start { background: #3b82f6; color: white; }
    .btn-finish { background: #10b981; color: white; }
  `]
})
export class KitchenDashboardComponent implements OnInit, OnDestroy {
  orders: KitchenOrder[] = [];
  loading = false;
  showModal = false;
  selectedOrder: KitchenOrder | null = null;
  private subs: Subscription[] = [];
  private running = true;

  constructor(
    private orderService: OrderService,
    private kitchen: KitchenService,
    private notificationService: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadOrders();
    this.subs.push(this.orderService.orderCreated$.subscribe(() => this.loadOrders()));
    const pollSub = interval(30000).pipe(takeWhile(() => this.running)).subscribe(() => this.loadOrders());
    this.subs.push(pollSub);
  }

  ngOnDestroy(): void {
    this.running = false;
    this.subs.forEach(s => s.unsubscribe());
  }

  loadOrders(): void {
    this.loading = true;
    this.kitchen.getOrders(true).subscribe({
      next: (orders: any[]) => {
        this.orders = (orders || []).filter(o => ['PENDENTE', 'EM_PREPARO'].includes(o.status));
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao carregar pedidos:', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getPendingCount(): number {
    return this.orders.filter(o => o.status === 'PENDENTE').length;
  }

  getPreparingCount(): number {
    return this.orders.filter(o => o.status === 'EM_PREPARO').length;
  }

  getStatusLabel(status?: string): string {
    const labels: any = { 'PENDENTE': 'Aguardando', 'EM_PREPARO': 'Em Preparo', 'PRONTO': 'Pronto' };
    return labels[status || ''] || (status || '');
  }

  getItemsCount(order: KitchenOrder | any): number {
    if (!order) return 0;
    if (order.itemsJson) {
      try {
        const items = JSON.parse(order.itemsJson);
        if (Array.isArray(items)) {
          // Se for array de números (formato antigo), retornar o tamanho
          if (items.length > 0 && typeof items[0] === 'number') {
            return items.length;
          }
          // Formato novo: somar as quantidades
          return items.reduce((sum: number, item: any) => sum + (Number(item.quantity) || 0), 0);
        }
        return 0;
      } catch {
        return 0;
      }
    }
    if (Array.isArray(order.items)) {
      return order.items.reduce((s: number, it: any) => s + (Number(it.quantity) || 0), 0);
    }
    return 0;
  }

  getOrderItems(order: KitchenOrder | any): any[] {
    if (!order) return [];
    if (order.itemsJson) {
      try {
        const parsed = JSON.parse(order.itemsJson);
        // Se for array de números (formato antigo), retornar vazio
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'number') {
          return [];
        }
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }
    return Array.isArray(order.items) ? order.items : [];
  }

  getOrderItemsInline(order: KitchenOrder | any): string {
    const items = this.getOrderItems(order);
    if (!items || items.length === 0) {
      // Verificar se é formato antigo (só IDs)
      if (order.itemsJson) {
        try {
          const parsed = JSON.parse(order.itemsJson);
          if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'number') {
            return `${parsed.length} item(s) - detalhes indisponíveis`;
          }
        } catch {}
      }
      return '';
    }
    return items.map((i: any) => {
      const productName = i.productName || i.name || (i.product?.name) || 'Item';
      const qty = i.quantity || 1;
      return `${qty}x ${productName}`;
    }).slice(0, 4).join(', ');
  }

  formatPrice(value?: number): string {
    const v = Number(value) || 0;
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  openOrderDetails(order: KitchenOrder): void {
    this.selectedOrder = order;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedOrder = null;
  }

  startPreparing(): void {
    if (!this.selectedOrder) return;
    const id = this.selectedOrder.id;
    this.kitchen.updateStatus(id, 'EM_PREPARO').subscribe({
      next: () => {
        this.notificationService.success('Pedido em preparo!');
        this.loadOrders();
        this.closeModal();
      },
      error: (err) => {
        console.error('Erro ao iniciar preparo:', err);
        this.notificationService.error('Erro ao iniciar preparo');
      }
    });
  }

  markReady(): void {
    if (!this.selectedOrder) return;
    const id = this.selectedOrder.id;
    this.kitchen.updateStatus(id, 'PRONTO').subscribe({
      next: () => {
        this.notificationService.success('Pedido pronto para entrega!');
        this.loadOrders();
        this.closeModal();
      },
      error: (err) => {
        console.error('Erro ao marcar como pronto:', err);
        this.notificationService.error('Erro ao marcar como pronto');
      }
    });
  }

  startPreparingOrder(order: KitchenOrder): void {
    const id = order.id;
    this.kitchen.updateStatus(id, 'EM_PREPARO').subscribe({
      next: () => {
        this.notificationService.success('Pedido em preparo!');
        this.loadOrders();
      },
      error: () => this.notificationService.error('Erro ao iniciar preparo')
    });
  }

  markReadyOrder(order: KitchenOrder): void {
    const id = order.id;
    this.kitchen.updateStatus(id, 'PRONTO').subscribe({
      next: () => {
        this.notificationService.success('Pedido pronto!');
        this.loadOrders();
      },
      error: () => this.notificationService.error('Erro ao marcar como pronto')
    });
  }
}
