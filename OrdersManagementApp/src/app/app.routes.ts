import { Routes } from '@angular/router';
import { AuthComponent } from './pages/auth/auth.component';
import { HomeComponent } from './pages/home/home.component';
import { UpdatePwdComponent } from './pages/update-pwd/update-pwd.component';

export const routes: Routes = [
   {
      path: '',
      component: AuthComponent
   },
   {
      path: 'home',
      component: HomeComponent
   },
   {
      path: 'administration',
      loadChildren: () => import('./administration/administration.module').then(m => m.AdministrationModule)
   },
   {
      path: 'orders',
      loadChildren: ()=> import('./commands/commands.module').then(m=>m.CommandsModule)
   },
   {
      path: 'update-pwd',
      component: UpdatePwdComponent
   }
];
