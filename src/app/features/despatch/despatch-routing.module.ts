import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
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

const routes: Routes = [
  {
    path: 'order-new',
    component: NewOrderComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'order-view',
    component: OrderViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'order-report',
    component: OrderReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'order-detail',
    component: OrderDetailsReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'dispatch-report',
    component: DispatchReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'dispatch-detail',
    component: DispatchDetailsReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sales-through',
    component: DispatchSalesThroughReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'tally-format',
    component: DispatchTallyFormatComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'dispatch-yearly-report',
    component: DispatchYearlyReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'dispatch-state-report',
    component: DispatchStateWiseReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'stock-report',
    component: StockReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'transfer-out',
    component: TransferOutReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'top-moving',
    component: TopMovingReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'agewise',
    component: AgeWiseReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'agewise-pending',
    component: AgeWisePendingReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'multibox-report',
    component: MultiboxReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'article-stock',
    component: ArticleStockReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'dealerwise-rpt',
    component: DealerwiseMonthwiseArticlewiseComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'break-box-view-rpt',
    component: BreakBoxViewReportComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DespatchRoutingModule {}
