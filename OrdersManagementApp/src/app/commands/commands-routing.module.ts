import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { OrderManagementComponent } from './pages/order-management/order-management.component';
import { OrderListComponent } from './pages/order-list/order-list.component';
import { OrderTrashComponent } from './pages/order-trash/order-trash.component';
import { OrderUpdateComponent } from './pages/order-update/order-update.component';
import { ExploreCmdComponent } from './pages/explore-cmd/explore-cmd.component';
import { OrdersListBComponent } from './pages/orders-list-b/orders-list-b.component';
import { OrdersDoneComponent } from './pages/orders-done/orders-done.component';
import { OrdersDeliveredComponent } from './pages/orders-delivered/orders-delivered.component';
import { OrdersExploreBComponent } from './pages/orders-explore-b/orders-explore-b.component';
import { OrdersExploreTComponent } from './pages/orders-explore-t/orders-explore-t.component';

const routes: Routes = [
  {path: '',
    component: MainPageComponent,
    children:[
      {path: 'add-order', component: OrderManagementComponent},
      {path: 'list-orders', component: OrderListComponent},
      {path: 'trash-orders', component: OrderTrashComponent},
      {path: 'update-order/:id', component: OrderUpdateComponent},
      {path: 'explore-order/:id', component: ExploreCmdComponent},
      {path: 'list-orders-B', component: OrdersListBComponent},
      {path: 'orders-done', component: OrdersDoneComponent},
      {path: 'orders-delivered', component: OrdersDeliveredComponent},
      {path: 'explore-order-b/:id',  component: OrdersExploreBComponent},
      {path: 'explore-order-T/:id', component: OrdersExploreTComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CommandsRoutingModule { }
