import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { AccountsListComponent } from './pages/chart-of-accounts/account-list/accounts-list.component';
import { ChartOfAccountsFinanceComponent } from './pages/chart-of-accounts-finance/chart-of-accounts-finance-lookup/chart-of-accounts-finance.component';
import { ImportChartOfAccountsComponent } from './pages/import-chart-of-accounts/import-chart-of-accounts.component';
import { OpeningBalanceComponent } from './pages/opening-balance/opening-balance.component';
import { ListMiscellaneousPaymentsComponent } from './pages/miscellaneous-payment/list-miscellaneous-payments/list-miscellaneous-payments.component';
import { MiscPaymentGstListComponent } from './pages/miscellaneous-payment/misc-payment-gst-list/misc-payment-gst-list.component';
import { DepreciationListComponent } from './pages/depreciation/depreciation-list/depreciation-list.component';
import { FixedAsstesListComponent } from './pages/fixed-asset/fixed-asstes-list/fixed-asstes-list.component';
import { ListMiscReceiptComponent } from './pages/misc-reciept/list-misc-receipt/list-misc-receipt.component';
import { PdcListComponent } from './pages/pdc/pdc-list/pdc-list.component';
import { JournalVoucherListComponent } from './pages/journal-voucher/journal-voucher-list/journal-voucher-list.component';
import { DebitComponent } from './pages/debit-note/debit/debit.component';
import { CreditNoteListComponent } from './pages/credit-note/credit-note-list/credit-note-list.component';
import { SupplierPaymentListComponent } from './pages/supplier-payment/supplier-payment-list/supplier-payment-list.component';
import { PrePaymentListComponent } from './pages/pre-payment/pre-payment-list/pre-payment-list.component';
import { PrepaymentGstListComponent } from './pages/pre-payment/prepayment-gst-list/prepayment-gst-list.component';
import { PrepaymentPostingListComponent } from './pages/pre-payment-posting/prepayment-posting-list/prepayment-posting-list.component';
import { BankReconciliationAddComponent } from './pages/bank-reconciliation-add/bank-reconciliation-add.component';
import { LeaveSalaryPaymentComponent } from './pages/leave-salary-payment/leave-salary-payment.component';
import { RefundComponent } from './pages/deposit/refund/refund.component';
import { CustomerReceiptsComponent } from './pages/customer-receipts/customer-receipts/customer-receipts.component';

const routes: Routes = [
  {
    path: 'accounts',
    component: AccountsListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'chart-of-accounts-finance',
    component: ChartOfAccountsFinanceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'import-chart-of-accounts',
    component: ImportChartOfAccountsComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'opening-balance',
    component: OpeningBalanceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'miscellaneous-payment',
    component: ListMiscellaneousPaymentsComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'misc-payment',
    component: MiscPaymentGstListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'depreciation',
    component: DepreciationListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'fixed-assets',
    component: FixedAsstesListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'misc-receipt',
    component: ListMiscReceiptComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'pdc',
    component: PdcListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'journal-voucher',
    component: JournalVoucherListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'debit',
    component: DebitComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'credit-note',
    component: CreditNoteListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'supplier-payment',
    component: SupplierPaymentListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'pre-payment',
    component: PrePaymentListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'prepayment',
    component: PrepaymentGstListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'prepayment-posting',
    component: PrepaymentPostingListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'bank-reconciliation',
    component: BankReconciliationAddComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'emp-leave-salary',
    component: LeaveSalaryPaymentComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'deposit-refund',
    component: RefundComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'customer-receipt',
    component: CustomerReceiptsComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AccountsRoutingModule {}
