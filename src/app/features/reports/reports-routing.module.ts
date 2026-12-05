import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { AbsentListComponent } from './pages/absent-list/absent-list.component';
import { AgedPayableDetailsComponent } from './pages/aged-payable-details/aged-payable-details.component';
import { AgedPayablesComponent } from './pages/aged-payables/aged-payables.component';
import { AgedReceivableDetailsComponent } from './pages/aged-receivable-details/aged-receivable-details.component';
import { AgedReceivablesComponent } from './pages/aged-receivables/aged-receivables.component';
import { ARReportPageComponent } from './pages/ar-report-page/ar-report-page.component';
import { AttendanceSheetComponent } from './pages/attendance-sheet/attendance-sheet.component';
import { AttendanceMonitorReportComponent } from './pages/attendance-monitor-report/attendance-monitor-report.component';
import { ExitReportComponent } from './pages/exit-report/exit-report.component';
import { BalanceSheetDimensionComponent } from './pages/balance-sheet-dimension/balance-sheet-dimension.component';
import { BalanceSheetComponent } from './pages/balance-sheet/balance-sheet.component';
import { CashBookComponent } from './pages/cash-book/cash-book.component';
import { ConsignmentReturnDetailComponent } from './pages/consignment-return-detail/consignment-return-detail.component';
import { ConsignmentSummaryComponent } from './pages/consignment-summary/consignment-summary.component';
import { CustomerReportComponent } from './pages/customer-report/customer-report.component';
import { CustomerStatementDetailsComponent } from './pages/customer-statement-details/customer-statement-details.component';
import { DepreciationReportComponent } from './pages/depreciation-report/depreciation-report.component';
import { DiscountWiseSalesComponent } from './pages/discount-wise-sales/discount-wise-sales.component';
import { EditedAttendanceComponent } from './pages/edited-attendance/edited-attendance.component';
import { EPFRegisterReportComponent } from './pages/epf-register-report/epf-register-report.component';
import { ESIComponent } from './pages/esi/esi.component';
import { ExcessBreakDetailsComponent } from './pages/excess-break-details/excess-break-details.component';
import { ExcessBreaksComponent } from './pages/excess-breaks/excess-breaks.component';
import { FinalSettlementReportComponent } from './pages/final-settlement-report/final-settlement-report.component';
import { FixedAssetRegisterComponent } from './pages/fixed-asset-register/fixed-asset-register.component';
import { GstReportB2CLComponent } from './pages/gst-report-b2-cl/gst-report-b2-cl.component';
import { GstReportCDNRComponent } from './pages/gst-report-cdnr/gst-report-cdnr.component';
import { GstReportComponent } from './pages/gst-report/gst-report.component';
import { InputVatComponent } from './pages/input-vat/input-vat.component';
import { ItemQuantityStockComponent } from './pages/item-quantity-stock/item-quantity-stock.component';
import { ItemStockValueComponent } from './pages/item-stock-value/item-stock-value.component';
import { ItemWiseSalesSummaryComponent } from './pages/item-wise-sales-summary/item-wise-sales-summary.component';
import { ItemwisePurchaseReportComponent } from './pages/itemwise-purchase-report/itemwise-purchase-report.component';
import { ItemwisesalesComponent } from './pages/itemwisesales/itemwisesales.component';
import { JournalBookComponent } from './pages/journal-book/journal-book.component';
import { LateComerListComponent } from './pages/late-comer-list/late-comer-list.component';
import { LeavelistComponent } from './pages/leavelist/leavelist.component';
import { LedgerStatementDimensionComponent } from './pages/ledger-statement-dimension/ledger-statement-dimension.component';
import { LedgerStatementComponent } from './pages/ledger-statement/ledger-statement.component';
import { OutputVatComponent } from './pages/output-vat/output-vat.component';
import { PaySlipComponent } from './pages/pay-slip/pay-slip.component';
import { PayrollOtReportComponent } from './pages/payroll-ot-report/payroll-ot-report.component';
import { PayrollReportComponent } from './pages/payroll-report/payroll-report.component';
import { PDCReportComponent } from './pages/pdc-report/pdc-report.component';
import { PrepaymentPostingReportComponent } from './pages/prepayment-posting-report/prepayment-posting-report.component';
import { ProfitAndLossBranchComponent } from './pages/profit-and-loss-branch/profit-and-loss-branch.component';
import { ProfitAndLossDimensionComponent } from './pages/profit-and-loss-dimension/profit-and-loss-dimension.component';
import { ProfitAndLossComponent } from './pages/profit-and-loss/profit-and-loss.component';
import { ProfitLossDepartmentwiseComponent } from './pages/profit-loss-departmentwise/profit-loss-departmentwise.component';
import { PurchaseReportMarkComponent } from './pages/purchase-report-mark/purchase-report-mark.component';
import { PurchaseReportComponent } from './pages/purchase-report/purchase-report.component';
import { SalaryWPSComponent } from './pages/salary-wps/salary-wps.component';
import { SalesDetailComponent } from './pages/sales-detail/sales-detail.component';
import { SalesReportComponent } from './pages/sales-report/sales-report.component';
import { SalesSummaryComponent } from './pages/sales-summary/sales-summary.component';
import { ShiftMasterComponent } from './pages/shift-master/shift-master/shift-master.component';
import { StaffShiftChangeReportComponent } from './pages/staff-shift-change-report/staff-shift-change-report.component';
import { SupplierReportComponent } from './pages/supplier-report/supplier-report.component';
import { SupplierStatementDetailsComponent } from './pages/supplier-statement-details/supplier-statement-details.component';
import { SupplierwiseSalesComponent } from './pages/supplierwise-sales/supplierwise-sales.component';
import { SupplierwiseStockComponent } from './pages/supplierwise-stock/supplierwise-stock.component';
import { TenderSummaryComponent } from './pages/tender-summary/tender-summary.component';
import { TenderComponent } from './pages/tender/tender.component';
import { TimesheetReportComponent } from './pages/timesheet-report/timesheet-report.component';
import { TrialBalanceBranchWiseComponent } from './pages/trial-balance-branch-wise/trial-balance-branch-wise.component';
import { TrialBalanceDimensionAdvanceComponent } from './pages/trial-balance-dimension-advance/trial-balance-dimension-advance.component';
import { TrialBalanceFinDimensionComponent } from './pages/trial-balance-fin-dimension/trial-balance-fin-dimension.component';
import { TrialBalanceReportComponent } from './pages/trial-balance-report/trial-balance-report.component';
import { VatReturnComponent } from './pages/vat-return/vat-return.component';
import { WageRegisterComponent } from './pages/wage-register/wage-register.component';
import { ZReportComponent } from './pages/zreport/zreport.component';

const routes: Routes = [
  {
    path: 'journal-book',
    component: JournalBookComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'trial-balance-report',
    component: TrialBalanceReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'ledger-statement',
    component: LedgerStatementComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'profit-loss',
    component: ProfitAndLossComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'profit-loss-branch',
    component: ProfitAndLossBranchComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'cash-book',
    component: CashBookComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'balance-sheet',
    component: BalanceSheetComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'gst-report',
    component: GstReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'gst-report-b2cl',
    component: GstReportB2CLComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'supplier-report',
    component: SupplierReportComponent,
  },
  {
    path: 'customer-report',
    component: CustomerReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'age-receivables',
    component: AgedReceivablesComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'customer-statement-details',
    component: CustomerStatementDetailsComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'age-payables',
    component: AgedPayablesComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'supplier-statement-details',
    component: SupplierStatementDetailsComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'aged-payable-details',
    component: AgedPayableDetailsComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'aged-receivable-details',
    component: AgedReceivableDetailsComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'input-vat',
    component: InputVatComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'output-vat',
    component: OutputVatComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'vat-return',
    component: VatReturnComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'EPF-Register',
    component: EPFRegisterReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'esi-register',
    component: ESIComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-quantity',
    component: ItemQuantityStockComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-stock-value',
    component: ItemStockValueComponent,
  },
  {
    path: 'gst-report-cdnr',
    component: GstReportCDNRComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sales-summary',
    component: SalesSummaryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sales-detail',
    component: SalesDetailComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'consignment-summary',
    component: ConsignmentSummaryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'consignment-return-detail',
    component: ConsignmentReturnDetailComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'itemwise-sales',
    component: ItemwisesalesComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'itemWise-sales-summary',
    component: ItemWiseSalesSummaryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'discountwise-sales',
    component: DiscountWiseSalesComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'tender',
    component: TenderComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'tender-summary',
    component: TenderSummaryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'z-report',
    component: ZReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'trial-balance-fin-dimension',
    component: TrialBalanceFinDimensionComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'ar-report',
    component: ARReportPageComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'profitAndLoss-Dimension',
    component: ProfitAndLossDimensionComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'BalanceSheet-Dimension',
    component: BalanceSheetDimensionComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'TrialBalance-Dimension-advance',
    component: TrialBalanceDimensionAdvanceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'ledger-statement-Dimension',
    component: LedgerStatementDimensionComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'trial-balance-branch',
    component: TrialBalanceBranchWiseComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'purchase-report',
    component: PurchaseReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'itemwise-purchase-report',
    component: ItemwisePurchaseReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'supp-wise-sales',
    component: SupplierwiseSalesComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'supp-wise-stock',
    component: SupplierwiseStockComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'departmentwise-profitandloss',
    component: ProfitLossDepartmentwiseComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sales-report',
    component: SalesReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'purchase-report-mark',
    component: PurchaseReportMarkComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'shift-master',
    component: ShiftMasterComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'fixed-asset-register',
    component: FixedAssetRegisterComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'depreciation-report',
    component: DepreciationReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'pdc-report',
    component: PDCReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'prepayment-posting-report',
    component: PrepaymentPostingReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'pay-slip',
    component: PaySlipComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'wage-register',
    component: WageRegisterComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'attendance-sheet',
    component: AttendanceSheetComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'salary-wps',
    component: SalaryWPSComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'timesheet-report',
    component: TimesheetReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'payroll-report',
    component: PayrollReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'payroll-ot-report',
    component: PayrollOtReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'leave-list',
    component: LeavelistComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'finalsettlement-report',
    component: FinalSettlementReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'edited-attendance',
    component: EditedAttendanceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'late-comer-report',
    component: LateComerListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'absent-list',
    component: AbsentListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'excess-breaks',
    component: ExcessBreaksComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'staff-shift-change-report',
    component: StaffShiftChangeReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'excess-break-details',
    component: ExcessBreakDetailsComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'exit-report',
    component: ExitReportComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'attendance-monitor',
    component: AttendanceMonitorReportComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReportsRoutingModule {}
