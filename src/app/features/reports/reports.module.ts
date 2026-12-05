import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    DxAutocompleteModule, DxButtonModule, DxCheckBoxModule, DxDataGridModule, DxDateBoxModule, DxDropDownBoxModule, DxDropDownButtonModule, DxFileUploaderModule, DxFormModule, DxListModule, DxLoadIndicatorModule, DxLoadPanelModule, DxNumberBoxModule, DxPopupModule, DxProgressBarModule, DxRadioGroupModule, DxSelectBoxModule, DxSortableModule, DxTabPanelModule,
    DxTabsModule, DxTagBoxModule, DxTextAreaModule, DxTextBoxModule, DxToolbarModule, DxValidationGroupModule, DxValidatorModule
} from 'devextreme-angular';
import {
    DxiGroupModule, DxiItemModule, DxoFormItemModule, DxoItemModule, DxoLoadPanelModule, DxoLookupModule, DxoSummaryModule
} from 'devextreme-angular/ui/nested';
import { FormTextboxModule } from 'src/app/components';
import { CustomDatePopupModule } from 'src/app/components/utils/custom-date-popup/custom-date-popup.component';
import { AccountsModule } from 'src/app/features/accounts/accounts.module';
import { HrModule } from 'src/app/features/hr/hr.module';
import { InventoryModule } from 'src/app/features/inventory/inventory.module';
import { MasterDataModule } from 'src/app/features/master-data/master-data.module';
import { OperationsModule } from 'src/app/features/operations/operations.module';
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
import { PayrollViewReportComponent } from './pages/payroll-view-report/payroll-view-report.component';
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
import { ShiftMasterAddComponent } from './pages/shift-master/shift-master-add/shift-master-add.component';
import { ShiftMasterEditComponent } from './pages/shift-master/shift-master-edit/shift-master-edit.component';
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
import { ReportsRoutingModule } from './reports-routing.module';

@NgModule({
  declarations: [
    AbsentListComponent,
    AgedPayableDetailsComponent,
    AgedPayablesComponent,
    AgedReceivableDetailsComponent,
    AgedReceivablesComponent,
    ARReportPageComponent,
    AttendanceMonitorReportComponent,
    AttendanceSheetComponent,
    BalanceSheetComponent,
    BalanceSheetDimensionComponent,
    CashBookComponent,
    ConsignmentReturnDetailComponent,
    ConsignmentSummaryComponent,
    CustomerReportComponent,
    CustomerStatementDetailsComponent,
    DepreciationReportComponent,
    DiscountWiseSalesComponent,
    EditedAttendanceComponent,
    EPFRegisterReportComponent,
    ESIComponent,
    ExcessBreakDetailsComponent,
    ExcessBreaksComponent,
    ExitReportComponent,
    FinalSettlementReportComponent,
    FixedAssetRegisterComponent,
    GstReportComponent,
    GstReportB2CLComponent,
    GstReportCDNRComponent,
    InputVatComponent,
    ItemQuantityStockComponent,
    ItemStockValueComponent,
    ItemWiseSalesSummaryComponent,
    ItemwisePurchaseReportComponent,
    ItemwisesalesComponent,
    JournalBookComponent,
    LateComerListComponent,
    LeavelistComponent,
    LedgerStatementComponent,
    LedgerStatementDimensionComponent,
    OutputVatComponent,
    PaySlipComponent,
    PayrollOtReportComponent,
    PayrollReportComponent,
    PayrollViewReportComponent,
    PDCReportComponent,
    PrepaymentPostingReportComponent,
    ProfitAndLossComponent,
    ProfitAndLossBranchComponent,
    ProfitAndLossDimensionComponent,
    ProfitLossDepartmentwiseComponent,
    PurchaseReportComponent,
    PurchaseReportMarkComponent,
    SalaryWPSComponent,
    SalesDetailComponent,
    SalesReportComponent,
    SalesSummaryComponent,
    ShiftMasterComponent,
    ShiftMasterAddComponent,
    ShiftMasterEditComponent,
    StaffShiftChangeReportComponent,
    SupplierReportComponent,
    SupplierStatementDetailsComponent,
    SupplierwiseSalesComponent,
    SupplierwiseStockComponent,
    TenderComponent,
    TenderSummaryComponent,
    TimesheetReportComponent,
    TrialBalanceBranchWiseComponent,
    TrialBalanceDimensionAdvanceComponent,
    TrialBalanceFinDimensionComponent,
    TrialBalanceReportComponent,
    VatReturnComponent,
    WageRegisterComponent,
    ZReportComponent,
  ],
  exports: [
    AbsentListComponent,
    AgedPayableDetailsComponent,
    AgedPayablesComponent,
    AgedReceivableDetailsComponent,
    AgedReceivablesComponent,
    ARReportPageComponent,
    AttendanceMonitorReportComponent,
    AttendanceSheetComponent,
    BalanceSheetComponent,
    BalanceSheetDimensionComponent,
    CashBookComponent,
    ConsignmentReturnDetailComponent,
    ConsignmentSummaryComponent,
    CustomerReportComponent,
    CustomerStatementDetailsComponent,
    DepreciationReportComponent,
    DiscountWiseSalesComponent,
    EditedAttendanceComponent,
    EPFRegisterReportComponent,
    ESIComponent,
    ExcessBreakDetailsComponent,
    ExcessBreaksComponent,
    ExitReportComponent,
    FinalSettlementReportComponent,
    FixedAssetRegisterComponent,
    GstReportComponent,
    GstReportB2CLComponent,
    GstReportCDNRComponent,
    InputVatComponent,
    ItemQuantityStockComponent,
    ItemStockValueComponent,
    ItemWiseSalesSummaryComponent,
    ItemwisePurchaseReportComponent,
    ItemwisesalesComponent,
    JournalBookComponent,
    LateComerListComponent,
    LeavelistComponent,
    LedgerStatementComponent,
    LedgerStatementDimensionComponent,
    OutputVatComponent,
    PaySlipComponent,
    PayrollOtReportComponent,
    PayrollReportComponent,
    PayrollViewReportComponent,
    PDCReportComponent,
    PrepaymentPostingReportComponent,
    ProfitAndLossComponent,
    ProfitAndLossBranchComponent,
    ProfitAndLossDimensionComponent,
    ProfitLossDepartmentwiseComponent,
    PurchaseReportComponent,
    PurchaseReportMarkComponent,
    SalaryWPSComponent,
    SalesDetailComponent,
    SalesReportComponent,
    SalesSummaryComponent,
    ShiftMasterComponent,
    ShiftMasterAddComponent,
    ShiftMasterEditComponent,
    StaffShiftChangeReportComponent,
    SupplierReportComponent,
    SupplierStatementDetailsComponent,
    SupplierwiseSalesComponent,
    SupplierwiseStockComponent,
    TenderComponent,
    TenderSummaryComponent,
    TimesheetReportComponent,
    TrialBalanceBranchWiseComponent,
    TrialBalanceDimensionAdvanceComponent,
    TrialBalanceFinDimensionComponent,
    TrialBalanceReportComponent,
    VatReturnComponent,
    WageRegisterComponent,
    ZReportComponent,
  ],
  imports: [
    CommonModule,
    ReportsRoutingModule,
    AccountsModule,
    OperationsModule,
    HrModule,
    InventoryModule,
    MasterDataModule,
    DxSelectBoxModule,
    DxTextAreaModule,
    DxDateBoxModule,
    DxFormModule,
    DxTextBoxModule,
    DxCheckBoxModule,
    DxRadioGroupModule,
    DxFileUploaderModule,
    DxDataGridModule,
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
    DxNumberBoxModule,
    DxValidationGroupModule,
    DxAutocompleteModule,
    DxTagBoxModule,
    FormTextboxModule,
    FormsModule,
    DxLoadPanelModule,
    DxLoadIndicatorModule,
    DxSortableModule,
    DxListModule,
    DxoSummaryModule,
    DxDropDownButtonModule,
    DxoLoadPanelModule,
    CustomDatePopupModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ReportsModule {}
