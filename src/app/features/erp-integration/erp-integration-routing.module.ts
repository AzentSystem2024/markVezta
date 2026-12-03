import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { ImportArDataComponent } from './pages/ar-import/import-ar-data/import-ar-data.component';
import { ARImportedListComponent } from './pages/ar-import/ar-imported-list/ar-imported-list.component';
import { ApListPageComponent } from './pages/ap-list-page/ap-list-page.component';
import { InventoryListPageComponent } from './pages/inventory-list-page/inventory-list-page.component';
import { ARManualMatchingComponent } from './pages/ar-manual-matching/ar-manual-matching.component';

const routes: Routes = [
  {
    path: 'import-ar',
    component: ImportArDataComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'ar-list',
    component: ARImportedListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'ap-list',
    component: ApListPageComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Inventory-List',
    component: InventoryListPageComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'ar-manual-matching',
    component: ARManualMatchingComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ErpIntegrationRoutingModule {}
