import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { InventoryComponent } from './pages/inventory/inventory.component';
import { BillComponent } from './pages/bill/bill.component';
import { CustomerComponent } from './pages/customer/customer.component';

export const routes: Routes = [
    {path: 'home', component: HomeComponent},
    {path: 'inventory', component: InventoryComponent},
    {path: 'bill', component: BillComponent},
    {path: 'customer', component: CustomerComponent},
    {path: '', redirectTo: 'home', pathMatch: 'full'}
    //{path: '**', redirectTo: 'home', pathMatch: 'full'},
];
