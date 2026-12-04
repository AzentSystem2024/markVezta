import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
    DxButtonModule, DxCheckBoxModule, DxDataGridModule, DxDateBoxModule, DxDropDownBoxModule, DxFileUploaderModule, DxFormModule, DxLoadIndicatorModule, DxLoadPanelModule, DxNumberBoxModule, DxPopupModule, DxProgressBarModule, DxRadioGroupModule, DxSelectBoxModule, DxSwitchModule, DxTabPanelModule,
    DxTabsModule, DxTagBoxModule, DxTemplateModule, DxTextAreaModule, DxTextBoxModule, DxToastModule, DxToolbarModule, DxTreeListModule, DxValidationGroupModule, DxValidatorModule
} from 'devextreme-angular';
import {
    DxiGroupModule, DxiItemModule, DxoFormItemModule, DxoItemModule, DxoLookupModule, DxoSummaryModule
} from 'devextreme-angular/ui/nested';
import { FormPopupModule, FormTextboxModule } from 'src/app/components';
import { CustomDatePopupModule } from 'src/app/components/utils/custom-date-popup/custom-date-popup.component';
import { OperationsModule } from 'src/app/features/operations/operations.module';
import { InventoryRoutingModule } from './inventory-routing.module';
import { ArticleStockViewComponent } from './pages/article-stock-view/article-stock-view.component';
import { CartonStockViewComponent } from './pages/carton-stock-view/carton-stock-view.component';
import { StockViewComponent } from './pages/item-stock-view/stock-view/stock-view.component';
import { LedgerSettingsListComponent } from './pages/ledger-settings/ledger-settings-list/ledger-settings-list.component';
import { PhysicalInventoryFormComponent } from './pages/physical-inventory/physical-inventory-form/physical-inventory-form.component';
import { PhysicalInventoryComponent } from './pages/physical-inventory/physical-inventory/physical-inventory.component';
import { StockAdjustmentAddComponent } from './pages/stock-adjustment/stock-adjustment-add/stock-adjustment-add.component';
import { StockAdjustmentEditComponent } from './pages/stock-adjustment/stock-adjustment-edit/stock-adjustment-edit.component';
import { StockAdjustmentListComponent } from './pages/stock-adjustment/stock-adjustment-list/stock-adjustment-list.component';
import { StockMovementReportComponent } from './pages/stock-movement-report/stock-movement-report/stock-movement-report.component';
import { StockMovementViewComponent } from './pages/stock-movement-report/stock-movement-view/stock-movement-view.component';
import { StockViewListComponent } from './pages/stock-view-list/stock-view-list.component';
import { StorewiseStockViewComponent } from './pages/store-wise-stock/storewise-stock-view/storewise-stock-view.component';
import { TransferInInventoryFormComponent } from './pages/transfer-in/transfer-in-inventory-form/transfer-in-inventory-form.component';
import { TransferInInventoryComponent } from './pages/transfer-in/transfer-in-inventory/transfer-in-inventory.component';
import { TransferOutInventoryAddMarkComponent } from './pages/transfer-out/transfer-out-inventory-add-mark/transfer-out-inventory-add-mark.component';
import { TransferOutInventoryAddComponent } from './pages/transfer-out/transfer-out-inventory-add/transfer-out-inventory-add.component';
import { TransferOutInventoryMarkComponent } from './pages/transfer-out/transfer-out-inventory-mark/transfer-out-inventory-mark.component';
import { TransferOutInventoryComponent } from './pages/transfer-out/transfer-out-inventory/transfer-out-inventory.component';

@NgModule({
  declarations: [
    ArticleStockViewComponent,
    CartonStockViewComponent,
    StockViewComponent,
    LedgerSettingsListComponent,
    PhysicalInventoryComponent,
    PhysicalInventoryFormComponent,
    StockAdjustmentAddComponent,
    StockAdjustmentEditComponent,
    StockAdjustmentListComponent,
    StockMovementReportComponent,
    StockMovementViewComponent,
    StockViewListComponent,
    StorewiseStockViewComponent,
    TransferInInventoryComponent,
    TransferInInventoryFormComponent,
    TransferOutInventoryComponent,
    TransferOutInventoryAddComponent,
    TransferOutInventoryAddMarkComponent,
    TransferOutInventoryMarkComponent,
  ],
  exports: [
    ArticleStockViewComponent,
    CartonStockViewComponent,
    StockViewComponent,
    LedgerSettingsListComponent,
    PhysicalInventoryComponent,
    PhysicalInventoryFormComponent,
    StockAdjustmentAddComponent,
    StockAdjustmentEditComponent,
    StockAdjustmentListComponent,
    StockMovementReportComponent,
    StockMovementViewComponent,
    StockViewListComponent,
    StorewiseStockViewComponent,
    TransferInInventoryComponent,
    TransferInInventoryFormComponent,
    TransferOutInventoryComponent,
    TransferOutInventoryAddComponent,
    TransferOutInventoryAddMarkComponent,
    TransferOutInventoryMarkComponent,
  ],
  imports: [
    CommonModule,
    InventoryRoutingModule,
    OperationsModule,
    DxDataGridModule,
    DxSelectBoxModule,
    DxTextAreaModule,
    DxDateBoxModule,
    DxFormModule,
    DxTextBoxModule,
    DxCheckBoxModule,
    DxRadioGroupModule,
    DxFileUploaderModule,
    DxButtonModule,
    DxoItemModule,
    DxoFormItemModule,
    DxoLookupModule,
    DxValidatorModule,
    DxProgressBarModule,
    DxPopupModule,
    DxDropDownBoxModule,
    DxToolbarModule,
    DxiItemModule,
    DxTabPanelModule,
    DxTabsModule,
    DxiGroupModule,
    FormsModule,
    DxNumberBoxModule,
    DxoSummaryModule,
    DxTagBoxModule,
    FormTextboxModule,
    FormPopupModule,
    ReactiveFormsModule,
    DxValidationGroupModule,
    DxTreeListModule,
    DxLoadPanelModule,
    DxLoadIndicatorModule,
    DxTemplateModule,
    DxToastModule,
    DxSwitchModule,
    CustomDatePopupModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class InventoryModule {}
