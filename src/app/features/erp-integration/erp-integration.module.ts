import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  DxDataGridModule,
  DxButtonModule,
  DxPopupModule,
  DxTextBoxModule,
  DxFormModule,
  DxCheckBoxModule,
  DxValidatorModule,
  DxValidationGroupModule,
  DxLoadPanelModule,
  DxLoadIndicatorModule,
  DxSelectBoxModule,
  DxRadioGroupModule,
  DxDateBoxModule,
  DxTextAreaModule,
  DxFileUploaderModule,
  DxProgressBarModule,
  DxDropDownBoxModule,
  DxToolbarModule,
  DxTabPanelModule,
  DxTabsModule,
  DxNumberBoxModule,
  DxBoxModule,
} from 'devextreme-angular';
import {
  DxoItemModule,
  DxoFormItemModule,
  DxoLookupModule,
  DxiItemModule,
  DxiGroupModule,
  DxoSummaryModule,
} from 'devextreme-angular/ui/nested';
import { FormPopupModule } from 'src/app/components/utils/form-popup/form-popup.component';
import { FormTextboxModule } from 'src/app/components/utils/form-textbox/form-textbox.component';
import { CustomDatePopupModule } from 'src/app/components/utils/custom-date-popup/custom-date-popup.component';

import { ErpIntegrationRoutingModule } from './erp-integration-routing.module';
import { ApListPageComponent } from './pages/ap-list-page/ap-list-page.component';
import { ARImportedListComponent } from './pages/ar-import/ar-imported-list/ar-imported-list.component';
import { ImportArDataComponent } from './pages/ar-import/import-ar-data/import-ar-data.component';
import { ARManualMatchingComponent } from './pages/ar-manual-matching/ar-manual-matching.component';
import { ERPJVComponent } from './pages/erp-jv/erp-jv.component';
import { InventoryListPageComponent } from './pages/inventory-list-page/inventory-list-page.component';

@NgModule({
  declarations: [
    ApListPageComponent,
    ARImportedListComponent,
    ImportArDataComponent,
    ARManualMatchingComponent,
    ERPJVComponent,
    InventoryListPageComponent,
  ],
  exports: [
    ApListPageComponent,
    ARImportedListComponent,
    ImportArDataComponent,
    ARManualMatchingComponent,
    ERPJVComponent,
    InventoryListPageComponent,
  ],
  imports: [
    CommonModule,
    ErpIntegrationRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    DxDataGridModule,
    DxButtonModule,
    FormPopupModule,
    DxPopupModule,
    DxTextBoxModule,
    DxFormModule,
    DxCheckBoxModule,
    DxValidatorModule,
    DxValidationGroupModule,
    DxLoadPanelModule,
    DxLoadIndicatorModule,
    CustomDatePopupModule,
    DxSelectBoxModule,
    DxRadioGroupModule,
    DxDateBoxModule,
    DxTextAreaModule,
    FormTextboxModule,
    DxFileUploaderModule,
    DxoItemModule,
    DxoFormItemModule,
    DxoLookupModule,
    DxProgressBarModule,
    DxDropDownBoxModule,
    DxToolbarModule,
    DxiItemModule,
    DxTabPanelModule,
    DxTabsModule,
    DxiGroupModule,
    DxNumberBoxModule,
    DxoSummaryModule,
    DxBoxModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ErpIntegrationModule {}
