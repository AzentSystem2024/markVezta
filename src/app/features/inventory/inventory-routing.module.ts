import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { ArticleStockViewComponent } from './pages/article-stock-view/article-stock-view.component';
import { CartonStockViewComponent } from './pages/carton-stock-view/carton-stock-view.component';
import { StockViewComponent } from './pages/item-stock-view/stock-view/stock-view.component';
import { LedgerSettingsListComponent } from './pages/ledger-settings/ledger-settings-list/ledger-settings-list.component';
import { PhysicalInventoryComponent } from './pages/physical-inventory/physical-inventory/physical-inventory.component';
import { StockAdjustmentListComponent } from './pages/stock-adjustment/stock-adjustment-list/stock-adjustment-list.component';
import { StockMovementReportComponent } from './pages/stock-movement-report/stock-movement-report/stock-movement-report.component';
import { StockMovementViewComponent } from './pages/stock-movement-report/stock-movement-view/stock-movement-view.component';
import { StorewiseStockViewComponent } from './pages/store-wise-stock/storewise-stock-view/storewise-stock-view.component';
import { TransferInInventoryComponent } from './pages/transfer-in/transfer-in-inventory/transfer-in-inventory.component';
import { TransferOutInventoryMarkComponent } from './pages/transfer-out/transfer-out-inventory-mark/transfer-out-inventory-mark.component';
import { TransferOutInventoryComponent } from './pages/transfer-out/transfer-out-inventory/transfer-out-inventory.component';

const routes: Routes = [
  {
    path: 'stock-movement-view',
    component: StockMovementViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'article-stock-view',
    component: ArticleStockViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Carton-stock-view',
    component: CartonStockViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'transfer-out-inventory',
    component: TransferOutInventoryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'transfer-in-inventory',
    component: TransferInInventoryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'stock-adjustment',
    component: StockAdjustmentListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'stock-movement-report',
    component: StockMovementReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Physical-Inventory',
    component: PhysicalInventoryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'physical-inventory',
    component: PhysicalInventoryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'ledger-settings',
    component: LedgerSettingsListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'stock-view',
    component: StockViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'storewise-stock-view',
    component: StorewiseStockViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'transfer-out-inventory-mark',
    component: TransferOutInventoryMarkComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InventoryRoutingModule {}
