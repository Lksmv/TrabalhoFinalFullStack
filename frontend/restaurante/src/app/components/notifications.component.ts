import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../services/notification.service';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .notifications-container {
      position: fixed;
      top: 80px;
      right: 20px;
      z-index: 10000;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      pointer-events: none;
    }
    .toast {
      min-width: 300px;
      padding: 1rem 1.25rem;
      border-radius: 10px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      animation: slideInRight 0.3s ease-out;
      font-weight: 600;
      pointer-events: auto;
    }
    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(100%);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    .toast.success {
      background: #d1fae5;
      color: #065f46;
      border-left: 4px solid #10b981;
    }
    .toast.error {
      background: #fee2e2;
      color: #991b1b;
      border-left: 4px solid #ef4444;
    }
    .toast.info {
      background: #dbeafe;
      color: #1e40af;
      border-left: 4px solid #3b82f6;
    }
    .toast.warning {
      background: #fef3c7;
      color: #92400e;
      border-left: 4px solid #fbbf24;
    }
    .toast i {
      font-size: 1.25rem;
    }
    .toast-close {
      margin-left: auto;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 0.2s;
    }
    .toast-close:hover {
      opacity: 1;
    }
  `],
  template: `
    <div class="notifications-container">
      <div class="toast" 
           *ngFor="let notification of notifications"
           [class]="notification.type">
        <i class="fa-solid" 
           [class.fa-check-circle]="notification.type === 'success'"
           [class.fa-exclamation-circle]="notification.type === 'error'"
           [class.fa-info-circle]="notification.type === 'info'"
           [class.fa-exclamation-triangle]="notification.type === 'warning'"></i>
        <span>{{ notification.message }}</span>
        <i class="fa-solid fa-times toast-close" (click)="notificationService.remove(notification.id)"></i>
      </div>
    </div>
  `
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];

  constructor(
    public notificationService: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.notificationService.notifications.subscribe(notifs => {
      this.notifications = notifs;
      this.cdr.detectChanges();
    });
  }
}
