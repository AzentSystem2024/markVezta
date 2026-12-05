import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';

import { FormsModule } from '@angular/forms';
import {
    DxButtonModule, DxCheckBoxModule, DxDataGridModule, DxDateBoxModule, DxLoadIndicatorModule, DxLoadPanelModule, DxNumberBoxModule, DxPopupModule, DxSelectBoxModule, DxTagBoxModule, DxTextAreaModule, DxTextBoxModule, DxValidationGroupModule,
    DxValidatorModule
} from 'devextreme-angular';
import { DxiValidationRuleModule } from 'devextreme-angular/ui/nested';
import { CustomDatePopupModule } from 'src/app/components/utils/custom-date-popup/custom-date-popup.component';
import { DespatchRoutingModule } from './despatch-routing.module';
import { NewOrderComponent } from './pages/order/new-order/new-order.component';
import { OrderViewComponent } from './pages/order/order-view/order-view.component';
import { AgeWisePendingReportComponent } from './pages/reports/age-wise-pending-report/age-wise-pending-report.component';
import { AgeWiseReportComponent } from './pages/reports/age-wise-report/age-wise-report.component';
import { ArticleStockReportComponent } from './pages/reports/article-stock-report/article-stock-report.component';
import { BreakBoxViewReportComponent } from './pages/reports/break-box-view-report/break-box-view-report.component';
import { DealerwiseMonthwiseArticlewiseComponent } from './pages/reports/dealerwise-monthwise-articlewise/dealerwise-monthwise-articlewise.component';
import { DispatchDetailsReportComponent } from './pages/reports/dispatch-details-report/dispatch-details-report.component';
import { DispatchSalesThroughReportComponent } from './pages/reports/dispatch-sales-through-report/dispatch-sales-through-report.component';
import { DispatchStateWiseReportComponent } from './pages/reports/dispatch-state-wise-report/dispatch-state-wise-report.component';
import { DispatchReportComponent } from './pages/reports/dispatch-summary-report/dispatch-report.component';
import { DispatchTallyFormatComponent } from './pages/reports/dispatch-tally-format/dispatch-tally-format.component';
import { DispatchYearlyReportComponent } from './pages/reports/dispatch-yearly-report/dispatch-yearly-report.component';
import { MultiboxReportComponent } from './pages/reports/multibox-report/multibox-report.component';
import { OrderDetailsReportComponent } from './pages/reports/order-details-report/order-details-report.component';
import { OrderReportComponent } from './pages/reports/order-report/order-report.component';
import { StockReportComponent } from './pages/reports/stock-report/stock-report.component';
import { TopMovingReportComponent } from './pages/reports/top-moving-report/top-moving-report.component';
import { TransferOutReportComponent } from './pages/reports/transfer-out-report/transfer-out-report.component';

@NgModule({
  declarations: [
    NewOrderComponent,
    OrderViewComponent,
    AgeWisePendingReportComponent,
    AgeWiseReportComponent,
    ArticleStockReportComponent,
    BreakBoxViewReportComponent,
    DealerwiseMonthwiseArticlewiseComponent,
    DispatchDetailsReportComponent,
    DispatchSalesThroughReportComponent,
    DispatchStateWiseReportComponent,
    DispatchReportComponent,
    DispatchTallyFormatComponent,
    DispatchYearlyReportComponent,
    MultiboxReportComponent,
    OrderDetailsReportComponent,
    OrderReportComponent,
    StockReportComponent,
    TopMovingReportComponent,
    TransferOutReportComponent,
  ],
  exports: [
    NewOrderComponent,
    OrderViewComponent,
    AgeWisePendingReportComponent,
    AgeWiseReportComponent,
    ArticleStockReportComponent,
    BreakBoxViewReportComponent,
    DealerwiseMonthwiseArticlewiseComponent,
    DispatchDetailsReportComponent,
    DispatchSalesThroughReportComponent,
    DispatchStateWiseReportComponent,
    DispatchReportComponent,
    DispatchTallyFormatComponent,
    DispatchYearlyReportComponent,
    MultiboxReportComponent,
    OrderDetailsReportComponent,
    OrderReportComponent,
    StockReportComponent,
    TopMovingReportComponent,
    TransferOutReportComponent,
  ],
  imports: [
    CommonModule,
    DespatchRoutingModule,
    FormsModule,
    DxSelectBoxModule,
    DxCheckBoxModule,
    DxDateBoxModule,
    DxDataGridModule,
    DxTextAreaModule,
    DxButtonModule,
    DxPopupModule,
    DxTextBoxModule,
    DxLoadPanelModule,
    DxTagBoxModule,
    DxLoadIndicatorModule,
    CustomDatePopupModule,
    DxNumberBoxModule,
    DxValidationGroupModule,
    DxValidatorModule,
    DxiValidationRuleModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DespatchModule {}
