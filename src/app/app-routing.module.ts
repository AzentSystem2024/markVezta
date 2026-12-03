import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import {
  LoginFormComponent,
  ResetPasswordFormComponent,
  CreateAccountFormComponent,
  ChangePasswordFormComponent,
} from './components';
import { AuthGuardService } from './services';
import {
  SideNavOuterToolbarComponent,
  UnauthenticatedContentComponent,
} from './layouts';
import { InvoicePdfViewComponent } from './features/operations/pages/invoice/invoice-pdf-view/invoice-pdf-view.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    component: UnauthenticatedContentComponent,
    children: [
      {
        path: 'login',
        component: LoginFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'reset-password',
        component: ResetPasswordFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'create-account',
        component: CreateAccountFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'change-password/:recoveryCode',
        component: ChangePasswordFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'invoice-pdf/:invoiceId',
        component: InvoicePdfViewComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: '**',
        redirectTo: '/auth/login',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    component: SideNavOuterToolbarComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/accounts/accounts.module').then(
            (m) => m.AccountsModule,
          ),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/despatch/despatch.module').then(
            (m) => m.DespatchModule,
          ),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/erp-integration/erp-integration.module').then(
            (m) => m.ErpIntegrationModule,
          ),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/hr/hr.module').then((m) => m.HrModule),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/inventory/inventory.module').then(
            (m) => m.InventoryModule,
          ),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/master-data/master-data.module').then(
            (m) => m.MasterDataModule,
          ),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/operations/operations.module').then(
            (m) => m.OperationsModule,
          ),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/reports/reports.module').then(
            (m) => m.ReportsModule,
          ),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/settings/settings.module').then(
            (m) => m.SettingsModule,
          ),
      },
      {
        path: '**',
        redirectTo: '/auth/login',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true }), BrowserModule],
  providers: [AuthGuardService],
  exports: [RouterModule],
  declarations: [],
})
export class AppRoutingModule {}
