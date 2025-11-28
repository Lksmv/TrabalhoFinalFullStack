import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list.component';
import { OrderCreateComponent } from './components/order-create.component';
import { OrderListComponent } from './components/order-list.component';
import { KitchenDashboardComponent } from './components/kitchen-dashboard.component';
import { LoginComponent } from './components/login.component';
import { RegisterComponent } from './components/register.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'login' },
	{ path: 'login', component: LoginComponent },
	{ path: 'register', component: RegisterComponent },
	{ path: 'cardapio', component: OrderCreateComponent, canActivate: [AuthGuard] },
	{ path: 'products', component: ProductListComponent, canActivate: [AuthGuard] },
	{ path: 'orders', component: OrderListComponent, canActivate: [AuthGuard] },
	{ path: 'kitchen', component: KitchenDashboardComponent, canActivate: [AuthGuard] }
];
