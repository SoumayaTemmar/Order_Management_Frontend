import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './pages/main/main.component';
import { UserManagementComponent } from './pages/user-management/user-management.component';
import { ListUsersComponent } from './pages/list-users/list-users.component';
import { UsersTrashComponent } from './pages/users-trash/users-trash.component';
import { ProductManagementComponent } from './pages/product-management/product-management.component';
import { ProductsListComponent } from './pages/products-list/products-list.component';
import { ProductsTrashComponent } from './pages/products-trash/products-trash.component';
import { UserUpdateComponent } from './pages/user-update/user-update.component';
import { ProductUpdateComponent } from './pages/product-update/product-update.component';

const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
      { path: 'users', component: UserManagementComponent },
      { path: 'list-users', component: ListUsersComponent},
      { path: 'users-trash', component: UsersTrashComponent},
      {path: 'update-user/:id', component: UserUpdateComponent},
      { path: 'products', component: ProductManagementComponent},
      { path: 'list-products', component: ProductsListComponent},
      { path: 'products-trash', component: ProductsTrashComponent},
      {path: 'product-update/:id', component: ProductUpdateComponent}

    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdministrationRoutingModule { }
