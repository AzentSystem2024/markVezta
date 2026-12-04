import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
    DxAutocompleteModule,
    DxBoxModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxDataGridModule,
    DxDateBoxModule,
    DxDropDownBoxModule,
    DxDropDownButtonModule,
    DxFileUploaderModule,
    DxFormModule,
    DxLoadPanelModule,
    DxLookupModule,
    DxNumberBoxModule,
    DxPopupModule,
    DxProgressBarModule,
    DxRadioGroupModule,
    DxSelectBoxModule,
    DxTabPanelModule,
    DxTabsModule,
    DxTagBoxModule,
    DxTextAreaModule,
    DxTextBoxModule,
    DxToolbarModule,
    DxTooltipModule,
    DxValidationGroupModule,
    DxValidatorModule
} from 'devextreme-angular';
import {
    DxiButtonModule,
    DxiGroupModule,
    DxiItemModule,
    DxoFormItemModule,
    DxoItemModule,
    DxoLookupModule,
    DxoSummaryModule
} from 'devextreme-angular/ui/nested';
import { FormPopupModule, FormTextboxModule } from 'src/app/components';
import { CustomDatePopupModule } from 'src/app/components/utils/custom-date-popup/custom-date-popup.component';
import { TooltipCellModule } from 'src/app/components/utils/tooltip-cell/tooltip-cell.component';
import { AccountsRoutingModule } from './accounts-routing.module';

import { BankReconciliationAddComponent } from './pages/bank-reconciliation-add/bank-reconciliation-add.component';
import { ChartOfAccountsFinanceAddFormComponent } from './pages/chart-of-accounts-finance/chart-of-accounts-finance-add-form/chart-of-accounts-finance-add-form.component';
import { ChartOfAccountsFinanceEditFormComponent } from './pages/chart-of-accounts-finance/chart-of-accounts-finance-edit-form/chart-of-accounts-finance-edit-form.component';
import { ChartOfAccountsFinanceComponent } from './pages/chart-of-accounts-finance/chart-of-accounts-finance-lookup/chart-of-accounts-finance.component';
import { AccountsListComponent } from './pages/chart-of-accounts/account-list/accounts-list.component';
import { AddAccountComponent } from './pages/chart-of-accounts/add-account/add-account.component';
import { EditAccountComponent } from './pages/chart-of-accounts/edit-account/edit-account.component';
import { AddCreditNoteComponent } from './pages/credit-note/add-credit-note/add-credit-note.component';
import { CreditNoteListComponent } from './pages/credit-note/credit-note-list/credit-note-list.component';
import { EditCreditNoteComponent } from './pages/credit-note/edit-credit-note/edit-credit-note.component';
import { ViewCreditNoteComponent } from './pages/credit-note/view-credit-note/view-credit-note.component';
import { AddCutomerReceiptComponent } from './pages/customer-receipts/add-cutomer-receipt/add-cutomer-receipt.component';
import { CustomerReceiptsComponent } from './pages/customer-receipts/customer-receipts/customer-receipts.component';
import { EditCustomerReceiptComponent } from './pages/customer-receipts/edit-customer-receipt/edit-customer-receipt.component';
import { ViewCustomerReceiptComponent } from './pages/customer-receipts/view-customer-receipt/view-customer-receipt.component';
import { AddDebitComponent } from './pages/debit-note/add-debit/add-debit.component';
import { DebitComponent } from './pages/debit-note/debit/debit.component';
import { EditDebitComponent } from './pages/debit-note/edit-debit/edit-debit.component';
import { ViewDebitComponent } from './pages/debit-note/view-debit/view-debit.component';
import { RefundAddComponent } from './pages/deposit/refund-add/refund-add.component';
import { RefundEditComponent } from './pages/deposit/refund-edit/refund-edit.component';
import { RefundComponent } from './pages/deposit/refund/refund.component';
import { DepreciationAddComponent } from './pages/depreciation/depreciation-add/depreciation-add.component';
import { DepreciationEditComponent } from './pages/depreciation/depreciation-edit/depreciation-edit.component';
import { DepreciationListComponent } from './pages/depreciation/depreciation-list/depreciation-list.component';
import { FixedAsstesAddComponent } from './pages/fixed-asset/fixed-asstes-add/fixed-asstes-add.component';
import { FixedAsstesEditComponent } from './pages/fixed-asset/fixed-asstes-edit/fixed-asstes-edit.component';
import { FixedAsstesListComponent } from './pages/fixed-asset/fixed-asstes-list/fixed-asstes-list.component';
import { ImportChartOfAccountsComponent } from './pages/import-chart-of-accounts/import-chart-of-accounts.component';
import { AddJournalVoucharComponent } from './pages/journal-voucher/add-journal-vouchar/add-journal-vouchar.component';
import { CommitJournalVoucherComponent } from './pages/journal-voucher/commit-journal-voucher/commit-journal-voucher.component';
import { EditJournalVoucherComponent } from './pages/journal-voucher/edit-journal-voucher/edit-journal-voucher.component';
import { JournalVoucherListComponent } from './pages/journal-voucher/journal-voucher-list/journal-voucher-list.component';
import { ViewJournalVoucherComponent } from './pages/journal-voucher/view-journal-voucher/view-journal-voucher.component';
import { LeaveSalaryPaymentComponent } from './pages/leave-salary-payment/leave-salary-payment.component';
import { AddMiscReceiptComponent } from './pages/misc-reciept/add-misc-receipt/add-misc-receipt.component';
import { EditMiscReceiptComponent } from './pages/misc-reciept/edit-misc-receipt/edit-misc-receipt.component';
import { ListMiscReceiptComponent } from './pages/misc-reciept/list-misc-receipt/list-misc-receipt.component';
import { AddMiscellaneousPaymentComponent } from './pages/miscellaneous-payment/add-miscellaneous-payment/add-miscellaneous-payment.component';
import { ApproveMiscellaneousPaymentComponent } from './pages/miscellaneous-payment/approve-miscellaneous-payment/approve-miscellaneous-payment.component';
import { EditMiscellaneousPaymentComponent } from './pages/miscellaneous-payment/edit-miscellaneous-payment/edit-miscellaneous-payment.component';
import { ListMiscellaneousPaymentsComponent } from './pages/miscellaneous-payment/list-miscellaneous-payments/list-miscellaneous-payments.component';
import { MiscPaymentGstAddComponent } from './pages/miscellaneous-payment/misc-payment-gst-add/misc-payment-gst-add.component';
import { MiscPaymentGstEditComponent } from './pages/miscellaneous-payment/misc-payment-gst-edit/misc-payment-gst-edit.component';
import { MiscPaymentGstListComponent } from './pages/miscellaneous-payment/misc-payment-gst-list/misc-payment-gst-list.component';
import { VerifyMiscellaneousPaymentComponent } from './pages/miscellaneous-payment/verify-miscellaneous-payment/verify-miscellaneous-payment.component';
import { ViewMiscellaneousPaymentComponent } from './pages/miscellaneous-payment/view-miscellaneous-payment/view-miscellaneous-payment.component';
import { OpeningBalanceComponent } from './pages/opening-balance/opening-balance.component';
import { PdcAddFormComponent } from './pages/pdc/pdc-add-form/pdc-add-form.component';
import { PdcEditFormComponent } from './pages/pdc/pdc-edit-form/pdc-edit-form.component';
import { PdcListComponent } from './pages/pdc/pdc-list/pdc-list.component';
import { PrepaymentPostingAddComponent } from './pages/pre-payment-posting/prepayment-posting-add/prepayment-posting-add.component';
import { PrepaymentPostingEditComponent } from './pages/pre-payment-posting/prepayment-posting-edit/prepayment-posting-edit.component';
import { PrepaymentPostingListComponent } from './pages/pre-payment-posting/prepayment-posting-list/prepayment-posting-list.component';
import { PrePaymentAddComponent } from './pages/pre-payment/pre-payment-add/pre-payment-add.component';
import { PrePaymentEditComponent } from './pages/pre-payment/pre-payment-edit/pre-payment-edit.component';
import { PrePaymentListComponent } from './pages/pre-payment/pre-payment-list/pre-payment-list.component';
import { PrepaymentGstAddComponent } from './pages/pre-payment/prepayment-gst-add/prepayment-gst-add.component';
import { PrepaymentGstEditComponent } from './pages/pre-payment/prepayment-gst-edit/prepayment-gst-edit.component';
import { PrepaymentGstListComponent } from './pages/pre-payment/prepayment-gst-list/prepayment-gst-list.component';
import { AddSupplierPaymentComponent } from './pages/supplier-payment/add-supplier-payment/add-supplier-payment.component';
import { EditSupplierPaymentComponent } from './pages/supplier-payment/edit-supplier-payment/edit-supplier-payment.component';
import { SupplierPaymentListComponent } from './pages/supplier-payment/supplier-payment-list/supplier-payment-list.component';

@NgModule({
  declarations: [
    BankReconciliationAddComponent,
    AccountsListComponent,
    AddAccountComponent,
    EditAccountComponent,
    ChartOfAccountsFinanceComponent,
    ChartOfAccountsFinanceAddFormComponent,
    ChartOfAccountsFinanceEditFormComponent,
    AddCreditNoteComponent,
    CreditNoteListComponent,
    EditCreditNoteComponent,
    ViewCreditNoteComponent,
    AddCutomerReceiptComponent,
    CustomerReceiptsComponent,
    EditCustomerReceiptComponent,
    ViewCustomerReceiptComponent,
    AddDebitComponent,
    DebitComponent,
    EditDebitComponent,
    ViewDebitComponent,
    RefundComponent,
    RefundAddComponent,
    RefundEditComponent,
    DepreciationAddComponent,
    DepreciationEditComponent,
    DepreciationListComponent,
    FixedAsstesAddComponent,
    FixedAsstesEditComponent,
    FixedAsstesListComponent,
    ImportChartOfAccountsComponent,
    AddJournalVoucharComponent,
    CommitJournalVoucherComponent,
    EditJournalVoucherComponent,
    JournalVoucherListComponent,
    ViewJournalVoucherComponent,
    LeaveSalaryPaymentComponent,
    AddMiscReceiptComponent,
    EditMiscReceiptComponent,
    ListMiscReceiptComponent,
    AddMiscellaneousPaymentComponent,
    ApproveMiscellaneousPaymentComponent,
    EditMiscellaneousPaymentComponent,
    ListMiscellaneousPaymentsComponent,
    MiscPaymentGstAddComponent,
    MiscPaymentGstEditComponent,
    MiscPaymentGstListComponent,
    VerifyMiscellaneousPaymentComponent,
    ViewMiscellaneousPaymentComponent,
    OpeningBalanceComponent,
    PdcAddFormComponent,
    PdcEditFormComponent,
    PdcListComponent,
    PrePaymentAddComponent,
    PrePaymentEditComponent,
    PrePaymentListComponent,
    PrepaymentGstAddComponent,
    PrepaymentGstEditComponent,
    PrepaymentGstListComponent,
    PrepaymentPostingAddComponent,
    PrepaymentPostingEditComponent,
    PrepaymentPostingListComponent,
    AddSupplierPaymentComponent,
    EditSupplierPaymentComponent,
    SupplierPaymentListComponent,
  ],
  exports: [
    BankReconciliationAddComponent,
    AccountsListComponent,
    AddAccountComponent,
    EditAccountComponent,
    ChartOfAccountsFinanceComponent,
    ChartOfAccountsFinanceAddFormComponent,
    ChartOfAccountsFinanceEditFormComponent,
    AddCreditNoteComponent,
    CreditNoteListComponent,
    EditCreditNoteComponent,
    ViewCreditNoteComponent,
    AddCutomerReceiptComponent,
    CustomerReceiptsComponent,
    EditCustomerReceiptComponent,
    ViewCustomerReceiptComponent,
    AddDebitComponent,
    DebitComponent,
    EditDebitComponent,
    ViewDebitComponent,
    RefundComponent,
    RefundAddComponent,
    RefundEditComponent,
    DepreciationAddComponent,
    DepreciationEditComponent,
    DepreciationListComponent,
    FixedAsstesAddComponent,
    FixedAsstesEditComponent,
    FixedAsstesListComponent,
    ImportChartOfAccountsComponent,
    AddJournalVoucharComponent,
    CommitJournalVoucherComponent,
    EditJournalVoucherComponent,
    JournalVoucherListComponent,
    ViewJournalVoucherComponent,
    LeaveSalaryPaymentComponent,
    AddMiscReceiptComponent,
    EditMiscReceiptComponent,
    ListMiscReceiptComponent,
    AddMiscellaneousPaymentComponent,
    ApproveMiscellaneousPaymentComponent,
    EditMiscellaneousPaymentComponent,
    ListMiscellaneousPaymentsComponent,
    MiscPaymentGstAddComponent,
    MiscPaymentGstEditComponent,
    MiscPaymentGstListComponent,
    VerifyMiscellaneousPaymentComponent,
    ViewMiscellaneousPaymentComponent,
    OpeningBalanceComponent,
    PdcAddFormComponent,
    PdcEditFormComponent,
    PdcListComponent,
    PrePaymentAddComponent,
    PrePaymentEditComponent,
    PrePaymentListComponent,
    PrepaymentGstAddComponent,
    PrepaymentGstEditComponent,
    PrepaymentGstListComponent,
    PrepaymentPostingAddComponent,
    PrepaymentPostingEditComponent,
    PrepaymentPostingListComponent,
    AddSupplierPaymentComponent,
    EditSupplierPaymentComponent,
    SupplierPaymentListComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AccountsRoutingModule,
    FormTextboxModule,
    FormPopupModule,
    TooltipCellModule,
    CustomDatePopupModule,
    DxAutocompleteModule,
    DxBoxModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxDataGridModule,
    DxDateBoxModule,
    DxDropDownBoxModule,
    DxDropDownButtonModule,
    DxFileUploaderModule,
    DxFormModule,
    DxLoadPanelModule,
    DxLookupModule,
    DxNumberBoxModule,
    DxPopupModule,
    DxProgressBarModule,
    DxRadioGroupModule,
    DxSelectBoxModule,
    DxTabPanelModule,
    DxTabsModule,
    DxTagBoxModule,
    DxTextAreaModule,
    DxTextBoxModule,
    DxToolbarModule,
    DxTooltipModule,
    DxValidationGroupModule,
    DxValidatorModule,
    DxiButtonModule,
    DxiGroupModule,
    DxiItemModule,
    DxoFormItemModule,
    DxoItemModule,
    DxoLookupModule,
    DxoSummaryModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AccountsModule {}
