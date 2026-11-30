import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {
  DxSelectBoxModule,
  DxTemplateModule,
  DxChartModule,
  DxPieChartModule,
  DxTagBoxModule,
  DxRadioGroupModule,
  DxDateBoxModule,
  DxButtonModule,
  DxDataGridModule,
  DxValidatorModule,
  DxValidationGroupModule,
} from 'devextreme-angular';
import { AppComponent } from './app.component';
import { SideNavOuterToolbarModule, SingleCardModule } from './layouts';
import {
  AppFooterModule,
  ResetPasswordFormModule,
  CreateAccountFormModule,
  ChangePasswordFormModule,
  LoginFormModule,
  ToastContainerModule,
} from './components';
import {
  AuthService,
  ScreenService,
  AppInfoService,
  DataService,
  ToastService,
} from './services';
import { UnauthenticatedContentModule } from './layouts/unauthenticated-content/unauthenticated-content';
import { AppRoutingModule } from './app-routing.module';
import { AnalyticsDashboardModule } from './pages/analytics-dashboard/analytics-dashboard.component';
import { ThemeService } from './services';
import { DxFormModule } from 'devextreme-angular';
import { ReactiveFormsModule } from '@angular/forms';
import { TaskListModule } from 'src/app/components/library/task-list-grid/task-list-grid.component';
import { DepartmentListModule } from './features/master-data/pages/item-department/item-department-list/department-list.component';
import { DepartmentFormModule } from './features/master-data/pages/item-department/item-department-add-form/department-form.component';
import { CountryListModule } from './pages/country-list/country-list.component';
import { CountryFormModule } from './components/library/country-form/country-form.component';
import { ItemBrandListModule } from './pages/item-brand-list/item-brand-list.component';
import { ItmBrandFormModule } from './components/library/itm-brand-form/itm-brand-form.component';
import { CurrencyListModule } from './pages/currency-list/currency-list.component';
import { CurrencyFormModule } from './components/library/currency-form/currency-form.component';
import { CategoryListModule } from './features/master-data/pages/category/category-list/category-list.component';
import { CategoryFormModule } from './features/master-data/pages/item-category/item-category-add-form/category-form.component';
import { GstClassListModule } from './features/master-data/pages/gst-class/gst-class-list/gst-class-list.component';
import { GstClassFormModule } from './features/master-data/pages/gst-class/gst-class-add-form/gst-class-form.component';
import { PaymentTermsListModule } from './pages/payment-terms-list/payment-terms-list.component';
import { PaymentTermsFormModule } from './components/library/payment-terms-form/payment-terms-form.component';
import { DeliveryTermsListModule } from './pages/delivery-terms-list/delivery-terms-list.component';
import { DeliveryTermsFormModule } from './components/library/delivery-terms-form/delivery-terms-form.component';
import { StoresFormModule } from './features/master-data/pages/stores/stores-add-form/stores-form.component';
import { SupplierListModule } from './features/master-data/pages/supplier/supplier-list/supplier-list.component';
import { SupplierFormModule } from './features/master-data/pages/supplier/supplier-add-form/supplier-form.component';
import { StateListModule } from './features/master-data/pages/state/state-list/state-list.component';
import { StateFormModule } from './features/master-data/pages/state/state-add-form/state-form.component';
import { ItemProperty1ListModule } from './features/master-data/pages/item-property1/item-property1-list/item-property1-list.component';
import { ItemProperty2ListModule } from './features/master-data/pages/item-property2/item-property2-list/item-property2-list.component';
import { ItemProperty1FormModule } from './features/master-data/pages/item-property1/item-property1-add-form/item-property1-form.component';
import { ItemProperty2FormModule } from './features/master-data/pages/item-property2/item-property2-add-form/item-property2-form.component';
import { SalesmanListModule } from './pages/salesman-list/salesman-list.component';
import { SalesmanFormModule } from './components/library/salesman-form/salesman-form.component';
import { LandedCostListModule } from './pages/landed-cost-list/landed-cost-list.component';
import { TendersListModule } from './pages/tenders-list/tenders-list.component';
import { TendersFormModule } from './components/library/tenders-form/tenders-form.component';
import { LandedCostFormModule } from './components/library/landed-cost-form/landed-cost-form.component';
import { ReasonsListModule } from './features/master-data/pages/reasons/reasons-list/reasons-list.component';
import { ReasonsFormModule } from './features/master-data/pages/reasons/reasons-add-form/reasons-form.component';
import { ItemsListModule } from './features/master-data/pages/items/items-list/items-list.component';
import { ItemsFormModule } from './features/master-data/pages/items/items-add-form/items-form.component';
import { SubCategoryListModule } from './features/master-data/pages/item-sub-category/item-sub-category-list/subcategory-list.component';
import { SubCategoryFormModule } from './features/master-data/pages/item-sub-category/item-sub-category-add-form/subcategory-form.component';
import { UomListModule } from './features/master-data/pages/uom/uom-list/uom-list.component';
import { UomAddFormModule } from './features/master-data/pages/uom/uom-add-form/uom-add-form.component';
import { PackingFormModule } from './components/library/packing-add-form/packing-add-form.component';
import { PackingListModule } from './pages/packing-list/packing-list.component';
import { ItemsEditFormModule } from './features/master-data/pages/items/items-edit-form/items-edit-form.component';
import { StoreItemsModule } from './pages/store-items/store-items.component';
import { StoreItemsListModule } from './pages/store-items-list/store-items-list.component';
import { ItemProperty3Module } from './features/master-data/pages/item-property3/item-property3-list/item-property3.component';
import { ItemProperty4ListModule } from './features/master-data/pages/item-property4/item-property4-list/item-property4-list.component';
import { ItemProperty5ListModule } from './features/master-data/pages/item-property5/item-property5-list/item-property5-list.component';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { ImportItemsModule } from './features/master-data/pages/import-items/import-items-list/import-items.component';
import { ImportItemsTemplateModule } from './features/master-data/pages/import-items-template/import-items-template-list/import-items-template.component';
import { ImportItemTemplateFormModule } from './features/master-data/pages/import-items-template/import-items-template-add-form/import-item-template-form.component';
import { ImportItemTemplateEditFormModule } from './features/master-data/pages/import-items-template/import-items-template-edit-form/import-item-template-edit-form.component';
import { TooltipCellModule } from './components/utils/tooltip-cell/tooltip-cell.component';
import { ImportItemsDialogModule } from './features/master-data/pages/import-items/import-items-add-form/import-items-dialog.component';
import { ViewImportedItemsModule } from './features/master-data/pages/import-items/import-items-view-form/view-imported-items.component';
import { StoreItemsAddFormModule } from './pages/store-items-add-form/store-items-add-form.component';
import { ItemStorePropertiesLogModule } from './pages/item-store-properties-log/item-store-properties-log.component';
import { ItemStorePropertiesEditModule } from './pages/item-store-properties-edit/item-store-properties-edit.component';
import { UserLevelsModule } from './features/master-data/pages/user-levels/user-levels-list/user-levels.component';
import { UserLevelsFormModule } from './features/master-data/pages/user-levels/user-levels-add-form/user-levels-form.component';
import { UserLevelsEditFormModule } from './features/master-data/pages/user-levels/user-levels-edit-form/user-levels-edit-form.component';
import { PurchaseOrderNewFormModule } from './pop-up/operations/purchase-order-new-form/purchase-order-new-form.component';
import { PurchaseOrderEditFormModule } from './pop-up/operations/purchase-order-edit-form/purchase-order-edit-form.component';
import { PurchaseOrderVerifyFormModule } from './pop-up/operations/purchase-order-verify-form/purchase-order-verify-form.component';
import { PurchaseOrderApproveFormModule } from './pop-up/operations/purchase-order-approve-form/purchase-order-approve-form.component';
import { PurchaseOrderViewFormModule } from './pop-up/operations/purchase-order-view-form/purchase-order-view-form.component';
import { DocumentTemplatesListModule } from './settings/document-templates/document-templates-list/document-templates-list.component';
import { RouteReuseStrategy } from '@angular/router';
import { CustomReuseStrategy } from './custome-reuse-strategy';
import { GrnModule } from './pages/Operations/grn/grn/grn.component';
import { GrnNewFormModule } from './pop-up/operations/grn-new-form/grn-new-form.component';
import { GrnEditFormModule } from './pop-up/operations/grn-edit-form/grn-edit-form.component';
import { GrnVerifyFormModule } from './pop-up/operations/grn-verify-form/grn-verify-form.component';
import { GrnApproveFormModule } from './pop-up/operations/grn-approve-form/grn-approve-form.component';
import { GrnViewFormModule } from './pop-up/operations/grn-view-form/grn-view-form.component';
import { PurchaseReturnNewFormModule } from './pop-up/operations/purchase-return-new-form/purchase-return-new-form.component';
import { PurchaseReturnEditFormModule } from './pop-up/operations/purchase-return-edit-form/purchase-return-edit-form.component';
import { PurchaseReturnVerifyFormModule } from './pop-up/operations/purchase-return-verify-form/purchase-return-verify-form.component';
import { PurchaseReturnViewFormModule } from './pop-up/operations/purchase-return-view-form/purchase-return-view-form.component';
import { TransferOutModule } from './pages/Operations/transfer-out/transfer-out.component';
import { TransferOutNewFormModule } from './pop-up/operations/transfer-out-new-form/transfer-out-new-form.component';
import { TransferOutEditFormModule } from './pop-up/operations/transfer-out-edit-form/transfer-out-edit-form.component';
import { TransferOutVerifyFormModule } from './pop-up/operations/transfer-out-verify-form/transfer-out-verify-form.component';
import { TransferOutApproveFormModule } from './pop-up/operations/transfer-out-approve-form/transfer-out-approve-form.component';
import { TransferOutViewFormModule } from './pop-up/operations/transfer-out-view-form/transfer-out-view-form.component';
import { TransferInModule } from './pages/Operations/transfer-in/transfer-in.component';
import { TransferInNewFormModule } from './pop-up/operations/transfer-in-new-form/transfer-in-new-form.component';
import { TransferInEditFormModule } from './pop-up/operations/transfer-in-edit-form/transfer-in-edit-form.component';
import { TransferInViewFormModule } from './pop-up/operations/transfer-in-view-form/transfer-in-view-form.component';
import { ItemStorePricesModule } from './pages/Operations/item-store-prices/item-store-prices.component';
import { ItemStorePricesEditModule } from './pages/item-store-prices-edit/item-store-prices-edit.component';
import { ItemStorePriceVerifyApproveModule } from './pages/item-store-price-verify-approve/item-store-price-verify-approve.component';
import { ItemStorePriceViewModule } from './pages/item-store-price-view/item-store-price-view.component';
import { ItemStorePriceApproveModule } from './pages/item-store-price-approve/item-store-price-approve.component';
import { PromotionSchemaLogModule } from './pages/promotion-schema-log/promotion-schema-log.component';
import { PromotionSchemaEditModule } from './pages/promotion-schema-edit/promotion-schema-edit.component';
import { PromotionModule } from './pages/promotion/promotion.component';
import { PromotionPopupModule } from './pages/promotion-popup/promotion-popup.component';
import { PromotionLogModule } from './pages/promotion-log/promotion-log.component';
import { PromotionEditModule } from './pages/promotion-edit/promotion-edit.component';
import { PromotionVerifyModule } from './pages/promotion-verify/promotion-verify.component';
import { PromotionApproveModule } from './pages/promotion-approve/promotion-approve.component';
import { PromotionViewModule } from './pages/promotion-view/promotion-view.component';
import { StockViewListModule } from './pages/Operations/stock-view-list/stock-view-list.component';
import { SupplierEditModule } from './features/master-data/pages/supplier/supplier-edit-form/supplier-edit.component';
import { LandedCostEditModule } from './pages/landed-cost-edit/landed-cost-edit.component';
import { InterStoreTransferListModule } from './pages/Operations/inter-store-transfer-list/inter-store-transfer-list.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './services/auth.interceptor';
import { DesignationModule } from './pages/HR/Masters/designation/designation.component';
import { EOSModule } from './pages/HR/Masters/eos/eos.component';
import { PaySettingsModule } from './pages/HR/Masters/pay-settings/pay-settings.component';
import { LeaveSalaryModule } from './pages/HR/Masters/leave-type/leave-salary.component';
import { EmployeeLeaveModule } from './pages/HR/Masters/employee-leave/employee-leave.component';
import { EmployeeModule } from './pages/HR/Masters/employee/employee.component';
import { EmployeeAddFormModule } from './components/HR/Masters/employee-add-form/employee-add-form.component';
import { EmployeeEditFormFormModule } from './components/HR/Masters/employee-edit-form/employee-edit-form.component';
import { SalaryHeadsModule } from './components/HR/Masters/salary-heads/salary-heads.component';
import { AdvanceTypesModule } from './components/HR/Masters/advance-types/advance-types.component';
import { PayRevisionModule } from './components/HR/Masters/pay-revision/pay-revision.component';
import { PayRevisionEditModule } from './components/HR/Masters/pay-revision-edit/pay-revision-edit.component';
import { PayRevisionAddModule } from './components/HR/Masters/pay-revision-add/pay-revision-add.component';
import { PayRevisionVerifyModule } from './components/HR/Masters/pay-revision-verify/pay-revision-verify.component';
import { PayRevisionApproveModule } from './components/HR/Masters/pay-revision-approve/pay-revision-approve.component';
import { PayRevisionViewModule } from './components/HR/Masters/pay-revision-view/pay-revision-view.component';
import { TimesheetListModule } from './pages/HR/Masters/timesheet-list/timesheet-list.component';
import { TimesheetAddModule } from './components/HR/Masters/timesheet-add/timesheet-add.component';
import { TimesheetEditModule } from './components/HR/Masters/timesheet-edit/timesheet-edit.component';
import { StaffEOSModule } from './pages/HR/Masters/staff-eos/staff-eos.component';
import { TimesheetVerifyModule } from './components/HR/Masters/timesheet-verify/timesheet-verify.component';
import { TimesheetApproveModule } from './components/HR/Masters/timesheet-approve/timesheet-approve.component';
import { TimesheetViewModule } from './components/HR/Masters/timesheet-view/timesheet-view.component';
import { VerifyMiscellaneousPaymentModule } from './components/HR/Masters/verify-miscellaneous-payment/verify-miscellaneous-payment.component';
import { ApproveMiscellaneousPaymentModule } from './components/HR/Masters/approve-miscellaneous-payment/approve-miscellaneous-payment.component';
import { ViewMiscellaneousPaymentModule } from './components/HR/Masters/view-miscellaneous-payment/view-miscellaneous-payment.component';
import { PayrollListModule } from './pages/HR/Masters/payroll-list/payroll-list.component';
import { PayrollAddModule } from './components/HR/Masters/payroll-add/payroll-add.component';
import { PayrollVerifyModule } from './components/HR/Masters/payroll-verify/payroll-verify.component';
import { PayrollApproveModule } from './components/HR/Masters/payroll-approve/payroll-approve.component';
import { PayrollViewModule } from './components/HR/Masters/payroll-view/payroll-view.component';
import { AccountsModule } from './features/accounts/accounts.module';
import { ArticleListModule } from './features/master-data/pages/article/article-list/article-list.component';
import { ArticleAddModule } from './features/master-data/pages/article/article-add-form/article-add.component';
import { ArticleBrandModule } from './features/master-data/pages/article-brand/article-brand-list/article-brand.component';
import { ArticleColorModule } from './features/master-data/pages/article-color/article-color-list/article-color.component';
import { ArticleTypeModule } from './features/master-data/pages/article-type/article-type-list/article-type.component';
import { DealerModule } from './pages/ARTICLE/dealer/dealer.component';
import { CompanyMasterModule } from './features/master-data/pages/company-master/company-master-list/company-master.component';
import { ArticleEditModule } from './features/master-data/pages/article/article-edit-form/article-edit.component';
import { CategoryModule } from './pages/ARTICLE/category/category/category.component';
import { PackingModule } from './features/master-data/pages/packing/packing-list/packing.component';
import { PackingAddModule } from './features/master-data/pages/packing/packing-add-form/packing-add.component';
import { ArticleProductionViewModule } from './components/HR/Masters/article-production-view/article-production-view.component';
import { PackProductionViewModule } from './pages/ARTICLE/pack-production-view/pack-production-view.component';
import { StockMovementViewModule } from './features/inventory/pages/stock-movement-report/stock-movement-view/stock-movement-view.component';
import { PackingEditModule } from './features/master-data/pages/packing/packing-edit-form/packing-edit.component';
import { ArticleStockViewModule } from './pages/ARTICLE/article-stock-view/article-stock-view.component';
import { CartonStockViewModule } from './pages/ARTICLE/carton-stock-view/carton-stock-view.component';
import { TransferInViewModule } from './pages/ARTICLE/transfer-in-view/transfer-in-view.component';
import { UserRoleModule } from './features/master-data/pages/user-role/user-role-list/user-role.component';
import { UserLevelNewFormModule } from './features/master-data/pages/user-role/user-role-add-form/user-level-new-form.component';
import { UserLevelEditFormModule } from './features/master-data/pages/user-role/user-role-edit-form/user-level-edit-form.component';
import { UserModule } from './features/master-data/pages/user/user-list/user.component';
import { UserNewFormModule } from './features/master-data/pages/user/user-add-form/user-new-form.component';
import { UserEditFormModule } from './features/master-data/pages/user/user-edit-form/user-edit-form.component';
import { LedgerStatementModule } from './features/reports/pages/ledger-statement/ledger-statement.component';
import { EditCreditNoteModule } from './features/accounts/pages/credit-note/edit-credit-note/edit-credit-note.component';
import { AddDebitModule } from './features/accounts/pages/debit-note/add-debit/add-debit.component';
import { EditDebitModule } from 'src/app/features/accounts/pages/debit-note/edit-debit/edit-debit.component';
import { ViewDebitModule } from './features/accounts/pages/debit-note/view-debit/view-debit.component';
import { InvoiceListModule } from './pages/Operations/invoice-list/invoice-list.component';
import { AddInvoiceModule } from './pages/INVOICE/add-invoice/add-invoice.component';
import { EditInvoiceModule } from './pages/INVOICE/edit-invoice/edit-invoice.component';
import { ViewInvoiceModule } from './pages/INVOICE/view-invoice/view-invoice.component';
import { CustomerReceiptsModule } from './pages/Operations/customer-receipts/customer-receipts.component';
import { AddCutomerReceiptModule } from './pages/CUSTOMER-RECEIPTS/add-cutomer-receipt/add-cutomer-receipt.component';
import { EditCustomerReceiptModule } from './pages/CUSTOMER-RECEIPTS/edit-customer-receipt/edit-customer-receipt.component';
import { ViewCustomerReceiptModule } from './pages/CUSTOMER-RECEIPTS/view-customer-receipt/view-customer-receipt.component';
import { TrialBalanceReportModule } from './features/reports/pages/trial-balance-report/trial-balance-report.component';
import { JournalBookModule } from './pages/ACCOUNTS/journal-book/journal-book.component';
import { PayrollEditModule } from './components/HR/Masters/payroll-edit/payroll-edit.component';
import { SalaryHeadAddModule } from './components/HR/Masters/Salary Head/salary-head-add/salary-head-add.component';
import { SalaryHeadEditModule } from './components/HR/Masters/Salary Head/salary-head-edit/salary-head-edit.component';
import { CustomerEditFormModule } from './features/master-data/pages/customer/customer-edit-form/customer-edit-form.component';
import { CustomerListModule } from './features/master-data/pages/customer/customer-list/customer-list.component';
import { CustomerFormModule } from './features/master-data/pages/customer/customer-add-form/customer-form.component';
import { SupplierPaymentListModule } from './pages/ACCOUNTS/supplier-payment-list/supplier-payment-list.component';
import { AddSupplierPaymentModule } from './pages/SUPPLIER-PAYMENT/add-supplier-payment/add-supplier-payment.component';
import { PurchaseInvoiceListModule } from './pages/Operations/purchase-invoice-list/purchase-invoice-list.component';
import { AddPurchaseInvoiceModule } from './pages/PURCHASE INVOICE/add-purchase-invoice/add-purchase-invoice.component';
import { EditPurchaseInvoiceModule } from './pages/PURCHASE INVOICE/edit-purchase-invoice/edit-purchase-invoice.component';
import { EditSupplierPaymentModule } from './pages/SUPPLIER-PAYMENT/edit-supplier-payment/edit-supplier-payment.component';
import { AddSalaryPaymentModule } from './components/HR/Masters/SALARY-PAYMENT/add-salary-payment/add-salary-payment.component';
import { ListSalaryPaymentModule } from './pages/HR/Masters/list-salary-payment/list-salary-payment.component';
import { LeaveSalaryPaymentModule } from './pages/ACCOUNTS/leave-salary-payment/leave-salary-payment.component';
import { BoxProductionViewModule } from './components/HR/Masters/box-production-view/box-production-view.component';
import { PaytimeEntryModule } from './pages/HR/Masters/paytime-entry/paytime-entry.component';
import { EmployeeSalarySettingsAddModule } from './components/HR/Masters/employee-salary-settings-add/employee-salary-settings-add.component';
import { EmployeeSalarySettingsEditModule } from './components/HR/Masters/employee-salary-settings-edit/employee-salary-settings-edit.component';
import { EmployeeSalarySettingsModule } from './pages/HR/Masters/employee-salary-settings/employee-salary-settings.component';
import { PrePaymentEditModule } from './pages/PRE_PAYMENT (1)/PRE_PAYMENT/pre-payment-edit/pre-payment-edit.component';
import { CashBookModule } from './features/reports/pages/cash-book/cash-book.component';
import { BalanceSheetModule } from './features/reports/pages/balance-sheet/balance-sheet.component';
import { PrePaymentAddModule } from './pages/PRE_PAYMENT (1)/PRE_PAYMENT/pre-payment-add/pre-payment-add.component';
import { PrePaymentListModule } from './pages/ACCOUNTS/pre-payment-list/pre-payment-list.component';
import { ProfitAndLossModule } from './features/reports/pages/profit-and-loss/profit-and-loss.component';
import { SupplierReportModule } from './features/reports/pages/supplier-report/supplier-report.component';
import { CustomerReportModule } from './features/reports/pages/customer-report/customer-report.component';
import { AgedPayablesModule } from './features/reports/pages/aged-payables/aged-payables.component';
import { AgedReceivablesModule } from './features/reports/pages/aged-receivables/aged-receivables.component';
import { SupplierStatementDetailsModule } from './features/reports/pages/supplier-statement-details/supplier-statement-details.component';
import { CustomerStatementDetailsModule } from './features/reports/pages/customer-statement-details/customer-statement-details.component';
import { AgedReceivableDetailsModule } from './features/reports/pages/aged-receivable-details/aged-receivable-details.component';
import { AgedPayableDetailsModule } from './features/reports/pages/aged-payable-details/aged-payable-details.component';
import { ViewSalaryAdvanceModule } from './components/HR/Masters/view-salary-advance/view-salary-advance.component';
import { InputVatModule } from './features/reports/pages/input-vat/input-vat.component';
import { OutputVatModule } from './features/reports/pages/output-vat/output-vat.component';
import { VatReturnModule } from './features/reports/pages/vat-return/vat-return.component';
import { PurchaseOrderModule } from './pages/Operations/purchase-order/purchase-order.component';
import { PrepaymentPostingListModule } from './pages/ACCOUNTS/prepayment-posting-list/prepayment-posting-list.component';
import { PrepaymentPostingAddModule } from './pages/pre-payment-posting/prepayment-posting-add/prepayment-posting-add.component';
import { PrepaymentPostingEditModule } from './pages/pre-payment-posting/prepayment-posting-edit/prepayment-posting-edit.component';
import { DepartmentEditModule } from './features/master-data/pages/item-department/item-department-edit-form/department-edit.component';
import { GstClassEditModule } from './features/master-data/pages/gst-class/gst-class-edit-form/gst-class-edit.component';
import { SubcategoryEditModule } from './features/master-data/pages/item-sub-category/item-sub-category-edit-form/subcategory-edit.component';
import { ItemcategoryEditModule } from './features/master-data/pages/item-category/item-category-edit-form/itemcategory-edit.component';
import { ItemProperty1EditModule } from './features/master-data/pages/item-property1/item-property1-edit-form/item-property1-edit.component';
import { ItemProperty2EditModule } from './features/master-data/pages/item-property2/item-property2-edit-form/item-property2-edit.component';
import { ItemProperty3EditModule } from './features/master-data/pages/item-property3/item-property3-edit-form/item-property3-edit.component';
import { ItemProperty4EditModule } from './features/master-data/pages/item-property4/item-property4-edit-form/item-property4-edit.component';
import { ItemProperty5EditModule } from './features/master-data/pages/item-property5/item-property5-edit-form/item-property5-edit.component';
import { PaySlipModule } from './features/reports/pages/pay-slip/pay-slip.component';
import { TransferOutInventoryAddModule } from './features/inventory/pages/transfer-out/transfer-out-inventory-add/transfer-out-inventory-add.component';
import { TransferInInventoryModule } from './features/inventory/pages/transfer-in/transfer-in-inventory/transfer-in-inventory.component';
import { ReasonEditModule } from './features/master-data/pages/reasons/reasons-edit-form/reason-edit.component';
import { EPFRegisterReportModule } from './features/reports/pages/epf-register-report/epf-register-report.component';
import { WageRegisterModule } from './features/reports/pages/wage-register/wage-register.component';
import { ESIModule } from './features/reports/pages/esi/esi.component';
import { AttendanceSheetModule } from './features/reports/pages/attendance-sheet/attendance-sheet.component';
import { ItemQuantityStockModule } from './components/HR/Masters/item-quantity-stock/item-quantity-stock.component';
import { ItemStockValueModule } from './components/HR/Masters/item-stock-value/item-stock-value.component';
import { DeliveryNoteModule } from './pages/Operations/delivery-note/delivery-note.component';
import { QuotationModule } from './pages/Operations/quotation/quotation.component';
import { QuotationFormModule } from './pages/quotation-form/quotation-form.component';
import { SalesOrderFormModule } from './pages/sales-order-form/sales-order-form.component';
import { InvoiceDeliveryModule } from './pages/invoice-delivery/invoice-delivery.component';
import { InvoiceDeliveryFormModule } from './pages/invoice-delivery-form/invoice-delivery-form.component';
import { PhysicalInventoryModule } from './features/inventory/pages/physical-inventory/physical-inventory/physical-inventory.component';
import { PhysicalInventoryFormModule } from './features/inventory/pages/physical-inventory/physical-inventory-form/physical-inventory-form.component';
import { DeliveryReturnModule } from './pages/delivery-return/delivery-return.component';
import { DeliveryReturnAddModule } from './pages/delivery-return-add/delivery-return-add.component';
import { DeliveryReturnEditModule } from './pages/delivery-return-edit/delivery-return-edit.component';
import { DeliveryAddressModule } from './components/HR/Masters/delivery-address/delivery-address.component';
import { ChangePasswordModule } from './components/library/PROFILEPAGE/change-password/change-password.component';
import { SecurityPolicyModule } from './features/master-data/pages/security-policy/security-policy-list/security-policy.component';
import { ResetPasswordModule } from './pages/reset-password/reset-password.component';
import { BankReconciliationAddModule } from './pages/bank-reconciliation-add/bank-reconciliation-add.component';
import { PurchaseReturnDebitFormModule } from './pages/purchase-return-debit-form/purchase-return-debit-form.component';
import { MiscPaymentGstListModule } from './components/HR/Masters/misc-payment-gst-list/misc-payment-gst-list.component';
import { MiscPaymentGstAddModule } from './components/HR/Masters/misc-payment-gst-add/misc-payment-gst-add.component';
import { MiscPaymentGstEditModule } from './components/HR/Masters/misc-payment-gst-edit/misc-payment-gst-edit.component';
import { PrePaymentGstListModule } from './pages/PRE_PAYMENT (1)/PRE_PAYMENT/prepayment-gst-list/prepayment-gst-list.component';
import { PrePaymentGstAddModule } from './pages/PRE_PAYMENT (1)/PRE_PAYMENT/prepayment-gst-add/prepayment-gst-add.component';
import { PrePaymentGstEditModule } from './pages/PRE_PAYMENT (1)/PRE_PAYMENT/prepayment-gst-edit/prepayment-gst-edit.component';
import { InvoiceTrOutModule } from './pages/Operations/invoice-tr-out/invoice-tr-out.component';
import { InvoiceTrOutAddModule } from './pages/INVOICE/invoice-tr-out-add/invoice-tr-out-add.component';
import { EditInvoiceTrOutModule } from './pages/INVOICE/edit-invoice-tr-out/edit-invoice-tr-out.component';
import { ViewInvoiceTrOutModule } from './pages/INVOICE/view-invoice-tr-out/view-invoice-tr-out.component';
import { StateEditModule } from './features/master-data/pages/state/state-edit-form/state-edit.component';
import { SettingsListModule } from './features/inventory/pages/prefix-settings/settings-list/settings-list.component';
import { GstReportModule } from './features/reports/pages/gst-report/gst-report.component';
import { GstReportB2CLModule } from './features/reports/pages/gst-report-b2-cl/gst-report-b2-cl.component';
import { GstReportCDNRModule } from './features/reports/pages/gst-report-cdnr/gst-report-cdnr.component';
import { UomEditModule } from './features/master-data/pages/uom/uom-edit-form/uom-edit.component';
import { ProductionJvAddModule } from './production-jv-add/production-jv-add.component';
import { ProductionJvViewModule } from './production-jv-view/production-jv-view.component';
import { BoxproductionJvAddModule } from './boxproduction-jv-add/boxproduction-jv-add.component';
import { ArticleproductionJvListModule } from './articleproduction-jv-list/articleproduction-jv-list.component';
import { ArticleproductionJvViewModule } from './articleproduction-jv-view/articleproduction-jv-view.component';
import { BoxproductionJvViewModule } from './boxproduction-jv-view/boxproduction-jv-view.component';
import { StockViewModule } from './features/inventory/pages/item-stock-view/stock-view/stock-view.component';
import { SaleReturnFormModule } from './sale-return-form/sale-return-form.component';
import { CustomDatePopupModule } from './custom-date-popup/custom-date-popup.component';
import { MiscellaneousInvoiceAddModule } from './pages/miscellaneous-invoice-add/miscellaneous-invoice-add.component';
import { MiscellaneousInvoiceEditModule } from './pages/miscellaneous-invoice-edit/miscellaneous-invoice-edit.component';
import { MiscellaneousPurchaseModule } from './pages/Operations/miscellaneous-purchase/miscellaneous-purchase.component';
import { MiscellaneousPurchaseAddModule } from './pages/miscellaneous-purchase-add/miscellaneous-purchase-add.component';
import { MiscellaneousPurchaseEditModule } from './pages/miscellaneous-purchase-edit/miscellaneous-purchase-edit.component';
import { SalaryHeadListModule } from './pages/HR/Masters/salary-head-list/salary-head-list.component';
import { TransferOutInventoryModule } from './features/inventory/pages/transfer-out/transfer-out-inventory/transfer-out-inventory.component';
import { ItemStorePricesLogModule } from './pages/item-store-prices-log/item-store-prices-log.component';
import { PurchaseReturnDebitModule } from './pages/Operations/purchase-return-debit/purchase-return-debit.component';
import { ProductionJvListModule } from './pages/Operations/production-jv-list/production-jv-list.component';
import { SaleReturnModule } from './pages/Operations/sale-return/sale-return.component';
import { MiscellaneousInvoiceModule } from './pages/Operations/miscellaneous-invoice/miscellaneous-invoice.component';
import { SalesOrderModule } from './pages/Operations/sales-order/sales-order.component';
import { SalaryWPSModule } from './pages/salary-wps/salary-wps.component';
import { SalesOrderFinancePopupFormModule } from './pages/Operations/sales-order-finance-popup-form/sales-order-finance-popup-form.component';
import { ProfitAndLossBranchModule } from './features/reports/pages/profit-and-loss-branch/profit-and-loss-branch.component';
import { StoresListModule } from './features/master-data/pages/stores/stores-list/stores-list.component';
import { SupplierFinListModule } from './features/master-data/pages/supplier-finance/supplier-finance-list/supplier-fin-list.component';
import { SupplierFinFormModule } from './features/master-data/pages/supplier-finance/supplier-finance-add-form/supplier-fin-form.component';
import { SupplierFinEditModule } from './features/master-data/pages/supplier-finance/supplier-finance-edit-form/supplier-fin-edit.component';
import { PayrollViewReportModule } from './components/HR/Masters/payroll-view-report/payroll-view-report.component';
import { InvoiceRetailModule } from './pages/Operations/invoice-retail/invoice-retail.component';
import { AddInvoiceRetailModule } from './pages/INVOICE/add-invoice-retail/add-invoice-retail.component';
import { EditItemStorePropertyModule } from './pop-up/operations/edit-item-store-property/edit-item-store-property.component';
import { MiscPurchaseInvoiceModule } from './pages/Operations/misc-purchase-invoice/misc-purchase-invoice.component';
import { MiscPurchInvoiceFormModule } from './pages/Operations/misc-purch-invoice-form/misc-purch-invoice-form.component';
import { EditPromotionModule } from './pages/edit-promotion/edit-promotion.component';
import { MiscellaneousSalesInvoiceModule } from './pages/Operations/miscellaneous-sales-invoice/miscellaneous-sales-invoice.component';
import { MiscellaneousSalesInvoiceFormModule } from './pages/Operations/miscellaneous-sales-invoice-form/miscellaneous-sales-invoice-form.component';
import { StorewiseStockViewModule } from './features/inventory/pages/store-wise-stock/storewise-stock-view/storewise-stock-view.component';
import { SalesSummaryModule } from './features/reports/pages/sales-summary/sales-summary.component';
import { SalesDetailModule } from './features/reports/pages/sales-detail/sales-detail.component';
import { ConsignmentSummaryModule } from './features/reports/pages/consignment-summary/consignment-summary.component';
import { ConsignmentReturnDetailModule } from './features/reports/pages/consignment-return-detail/consignment-return-detail.component';
import { ItemwisesalesModule } from './features/reports/pages/itemwisesales/itemwisesales.component';
import { ItemWiseSalesSummaryModule } from './features/reports/pages/item-wise-sales-summary/item-wise-sales-summary.component';
import { DiscountWiseSalesModule } from './features/reports/pages/discount-wise-sales/discount-wise-sales.component';
import { ViewPromotionWizardModule } from './pages/view-promotion-wizard/view-promotion-wizard.component';
import { TenderModule } from './features/reports/pages/tender/tender.component';
import { TenderSummaryModule } from './features/reports/pages/tender-summary/tender-summary.component';
import { ZReportModule } from './features/reports/pages/zreport/zreport.component';
import { SalesInvoiceRetailModule } from './pages/Operations/sales-invoice-retail/sales-invoice-retail.component';
import { AddSalesInvoiceRetailModule } from './pages/Operations/add-sales-invoice-retail/add-sales-invoice-retail.component';
import { ClinicianMasterModule } from './features/master-data/pages/clinician-master/clinician-master-list/clinician-master.component';
import { ClinicianEditFormModule } from './features/master-data/pages/clinician-master/clinician-master-edit-form/clinician-edit-form.component';
import { ClinicianNewFormModule } from './features/master-data/pages/clinician-master/clinician-master-add-form/clinician-new-form.component';
import { CptMasterNewFormModule } from './features/master-data/pages/cpt-master/cpt-master-add-form/cpt-master-new-form.component';
import { CptMasterEditFormModule } from './features/master-data/pages/cpt-master/cpt-master-edit-form/cpt-master-edit-form.component';
import { CPTMasterModule } from './features/master-data/pages/cpt-master/cpt-master-list/cpt-master.component';
import { DepartmentGroupModule } from './features/master-data/pages/department-group/department-group-list/department-group.component';
import { TrialBalanceFinDimensionModule } from './features/reports/pages/trial-balance-fin-dimension/trial-balance-fin-dimension.component';
import { ERPJVModule } from './pages/ERP-INTEGRATION/POPUP-PAGES/erp-jv/erp-jv.component';
import { DenialListModule } from './features/master-data/pages/denial/denial-list/denial-list.component';
import { DenialNewFormModule } from './features/master-data/pages/denial/denial-add-form/denial-new-form.component';
import { ProfitAndLossDimensionModule } from './features/reports/pages/profit-and-loss-dimension/profit-and-loss-dimension.component';
import { BalanceSheetDimensionModule } from './features/reports/pages/balance-sheet-dimension/balance-sheet-dimension.component';
import { ARReportPageModule } from './pages/ERP-INTEGRATION/ar-report-page/ar-report-page.component';
import { ARManualMatchingModule } from './pages/ERP-INTEGRATION/ar-manual-matching/ar-manual-matching.component';
import { LedgerStatementDimensionModule } from './features/reports/pages/ledger-statement-dimension/ledger-statement-dimension.component';
import { TrialBalanceDimensionAdvanceModule } from './features/reports/pages/trial-balance-dimension-advance/trial-balance-dimension-advance.component';
import { BarcodePrintModule } from './pages/barcode-print/barcode-print.component';
import { TrialBalanceBranchWiseModule } from './features/reports/pages/trial-balance-branch-wise/trial-balance-branch-wise.component';
import { DistrictModule } from './features/master-data/pages/district/district-list/district.component';
import { DistrictFormModule } from './features/master-data/pages/district/district-add-form/district-form.component';
import { DashboardMarkModule } from './pages/dashboard-mark/dashboard-mark.component';
import { PurchaseReportModule } from './features/reports/pages/purchase-report/purchase-report.component';
import { ItemwisePurchaseReportModule } from './features/reports/pages/itemwise-purchase-report/itemwise-purchase-report.component';
import { TimesheetReportModule } from './pages/HR/timesheet-report/timesheet-report.component';
import { PayrollReportModule } from './features/reports/pages/payroll-report/payroll-report.component';
import { PayrollOtReportModule } from './features/reports/pages/payroll-ot-report/payroll-ot-report.component';
import { LeavelistModule } from './features/reports/pages/leavelist/leavelist.component';
import { FinalSettlementReportModule } from './features/reports/pages/final-settlement-report/final-settlement-report.component';
import { AnalyticsDashboardVeztaMedicalComponent } from './pages/analytics-dashboard-vezta-medical/analytics-dashboard-vezta-medical.component';
import { RefundModule } from './pages/Operations/Deposit/refund/refund.component';
import { RefundAddModule } from './pages/Operations/Deposit/refund-add/refund-add.component';
import { RefundEditModule } from './pages/Operations/Deposit/refund-edit/refund-edit.component';
import { SupplierwiseSalesModule } from './features/reports/pages/supplierwise-sales/supplierwise-sales.component';
import { ProfitLossDepartmentwiseModule } from './features/reports/pages/profit-loss-departmentwise/profit-loss-departmentwise.component';
import { EmailSettingModule } from './email-setting/email-setting.component';
import { EmailSettingFormModule } from './email-setting-form/email-setting-form.component';
import { NewOrderModule } from './features/despatch/pages/order/new-order/new-order.component';
import { SalesReportModule } from './sales-report/sales-report.component';
import { PurchaseReportMarkModule } from './features/reports/pages/purchase-report-mark/purchase-report-mark.component';
import { OrderViewModule } from './features/despatch/pages/order/order-view/order-view.component';
import { TransferOutInventoryMarkModule } from './features/inventory/pages/transfer-out/transfer-out-inventory-mark/transfer-out-inventory-mark.component';
import { TransferOutInventoryAddMarkModule } from './features/inventory/pages/transfer-out/transfer-out-inventory-add-mark/transfer-out-inventory-add-mark.component';
import { OrderReportModule } from './features/despatch/pages/reports/order-report/order-report.component';
import { DispatchReportModule } from './features/despatch/pages/reports/dispatch-summary-report/dispatch-report.component';
import { StockReportModule } from './features/despatch/pages/reports/stock-report/stock-report.component';
import { MultiboxReportModule } from './features/despatch/pages/reports/multibox-report/multibox-report.component';
import { OrderDetailsReportModule } from './features/despatch/pages/reports/order-details-report/order-details-report.component';
import { DispatchDetailsReportModule } from './features/despatch/pages/reports/dispatch-details-report/dispatch-details-report.component';
import { DispatchYearlyReportModule } from './features/despatch/pages/reports/dispatch-yearly-report/dispatch-yearly-report.component';
import { DispatchStateWiseReportModule } from './features/despatch/pages/reports/dispatch-state-wise-report/dispatch-state-wise-report.component';
import { DispatchTallyFormatModule } from './features/despatch/pages/reports/dispatch-tally-format/dispatch-tally-format.component';
import { DispatchSalesThroughReportModule } from './features/despatch/pages/reports/dispatch-sales-through-report/dispatch-sales-through-report.component';
import { TransferOutReportModule } from './features/despatch/pages/reports/transfer-out-report/transfer-out-report.component';
import { TopMovingReportModule } from './features/despatch/pages/reports/top-moving-report/top-moving-report.component';
import { AgeWisePendingReportModule } from './features/despatch/pages/reports/age-wise-pending-report/age-wise-pending-report.component';
import { AgeWiseReportModule } from './features/despatch/pages/reports/age-wise-report/age-wise-report.component';
import { ArticleStockReportModule } from './features/despatch/pages/reports/article-stock-report/article-stock-report.component';
import { PendingActivityModule } from './pages/pending-activity/pending-activity.component';
import { ApListPageModule } from './pages/ERP-INTEGRATION/ap-list-page/ap-list-page.component';
import { InventoryListPageModule } from './pages/ERP-INTEGRATION/inventory-list-page/inventory-list-page.component';
import { EditedAttendanceModule } from './features/reports/pages/edited-attendance/edited-attendance.component';
import { LateComerListModule } from './features/reports/pages/late-comer-list/late-comer-list.component';
import { AbsentListModule } from './features/reports/pages/absent-list/absent-list.component';
import { ExcessBreaksModule } from './features/reports/pages/excess-breaks/excess-breaks.component';
import { StaffShiftChangeReportModule } from './features/reports/pages/staff-shift-change-report/staff-shift-change-report.component';
import { ShiftMasterModule } from './features/reports/pages/shift-master/shift-master/shift-master.component';
import { ShiftMasterAddModule } from './features/reports/pages/shift-master/shift-master-add/shift-master-add.component';
import { ShiftMasterEditModule } from './features/reports/pages/shift-master/shift-master-edit/shift-master-edit.component';
import { ExcessBreakDetailsModule } from './features/reports/pages/excess-break-details/excess-break-details.component';
import { DealerwiseMonthwiseArticlewiseComponent } from './features/despatch/pages/reports/dealerwise-monthwise-articlewise/dealerwise-monthwise-articlewise.component';
import { StockMovementReportModule } from './features/inventory/pages/stock-movement-report/stock-movement-report/stock-movement-report.component';
import { LedgerSettingsListModule } from './features/inventory/pages/ledger-settings/ledger-settings-list/ledger-settings-list.component';
import { TransferInInventoryFormModule } from './features/inventory/pages/transfer-in/transfer-in-inventory-form/transfer-in-inventory-form.component';

@NgModule({
  declarations: [
    AppComponent,
    AnalyticsDashboardVeztaMedicalComponent,
    DealerwiseMonthwiseArticlewiseComponent,
  ],
  imports: [
    ApListPageModule,
    InventoryListPageModule,
    OrderViewModule,
    NewOrderModule,
    LeaveSalaryPaymentModule,
    CustomDatePopupModule,
    DxTemplateModule,
    TaskListModule,
    BrowserModule,
    SideNavOuterToolbarModule,
    SingleCardModule,
    AppFooterModule,
    ResetPasswordFormModule,
    ResetPasswordModule,
    CreateAccountFormModule,
    ChangePasswordFormModule,
    LoginFormModule,
    ToastContainerModule,
    UnauthenticatedContentModule,
    DxSelectBoxModule,
    DxTagBoxModule,
    DxDateBoxModule,
    DxButtonModule,
    DxDataGridModule,
    DxValidatorModule,
    DxValidationGroupModule,
    DxRadioGroupModule,
    DxChartModule,
    DxPieChartModule,
    DenialListModule,
    AnalyticsDashboardModule,
    DxFormModule,
    ReactiveFormsModule,
    AppRoutingModule,
    DepartmentListModule,
    DepartmentFormModule,
    CountryListModule,
    CountryFormModule,
    ItemBrandListModule,
    ItmBrandFormModule,
    CurrencyListModule,
    CurrencyFormModule,
    CustomerListModule,
    CategoryListModule,
    CategoryFormModule,
    SubCategoryFormModule,
    GstClassListModule,
    GstClassFormModule,
    PaymentTermsListModule,
    PaymentTermsFormModule,
    DeliveryTermsListModule,
    DeliveryTermsFormModule,
    StoresListModule,
    StoresFormModule,
    SupplierListModule,
    SupplierFormModule,
    StateListModule,
    StateFormModule,
    ItemProperty1ListModule,
    ItemProperty2ListModule,
    ItemProperty1FormModule,
    ItemProperty2FormModule,
    SalesmanListModule,
    SalesmanFormModule,
    CustomerFormModule,
    CustomerEditFormModule,
    LandedCostListModule,
    LandedCostFormModule,
    TendersListModule,
    TendersFormModule,
    ReasonsListModule,
    ReasonsFormModule,
    ItemsListModule,
    ItemsFormModule,
    UomListModule,
    UomAddFormModule,
    PackingFormModule,
    PackingListModule,
    ItemsEditFormModule,
    StoreItemsModule,
    StoreItemsListModule,
    ItemProperty3Module,
    ItemProperty4ListModule,
    ItemProperty5ListModule,
    ImportItemsModule,
    ImportItemsTemplateModule,
    ImportItemTemplateFormModule,
    ImportItemTemplateEditFormModule,
    TooltipCellModule,
    ImportItemsDialogModule,
    ViewImportedItemsModule,
    StoreItemsAddFormModule,
    ItemStorePropertiesLogModule,
    ItemStorePropertiesEditModule,
    UserLevelsModule,
    UserLevelsFormModule,
    UserLevelsEditFormModule,
    PurchaseOrderNewFormModule,
    PurchaseOrderEditFormModule,
    PurchaseOrderVerifyFormModule,
    PurchaseOrderApproveFormModule,
    PurchaseOrderViewFormModule,
    DocumentTemplatesListModule,
    GrnModule,
    GrnNewFormModule,
    GrnEditFormModule,
    GrnVerifyFormModule,
    GrnApproveFormModule,
    GrnViewFormModule,
    PurchaseReturnNewFormModule,
    PurchaseReturnEditFormModule,
    PurchaseReturnVerifyFormModule,
    PurchaseOrderApproveFormModule,
    PurchaseReturnViewFormModule,
    TransferOutModule,
    TransferOutNewFormModule,
    TransferOutEditFormModule,
    TransferOutVerifyFormModule,
    TransferOutApproveFormModule,
    TransferOutViewFormModule,
    TransferInModule,
    TransferInNewFormModule,
    TransferInNewFormModule,
    TransferInEditFormModule,
    StoreItemsAddFormModule,
    ItemStorePropertiesLogModule,
    ItemStorePropertiesEditModule,
    ItemStorePricesModule,
    ItemStorePricesLogModule,
    ItemStorePricesEditModule,
    ItemStorePriceVerifyApproveModule,
    ItemStorePriceViewModule,
    ItemStorePriceApproveModule,
    PromotionSchemaLogModule,
    PromotionSchemaEditModule,
    PromotionModule,
    PromotionPopupModule,
    PromotionLogModule,
    PromotionEditModule,
    PromotionVerifyModule,
    PromotionApproveModule,
    PromotionViewModule,
    StockViewListModule,
    SupplierEditModule,
    LandedCostEditModule,
    InterStoreTransferListModule,
    TransferInViewFormModule,
    DesignationModule,
    EOSModule,
    PaySettingsModule,
    LeaveSalaryModule,
    EmployeeLeaveModule,
    AdvanceTypesModule,
    EmployeeModule,
    EmployeeAddFormModule,
    EmployeeEditFormFormModule,
    ArticleColorModule,
    ArticleBrandModule,
    ArticleTypeModule,
    SalaryHeadsModule,
    AdvanceTypesModule,
    PayRevisionModule,
    PayRevisionEditModule,
    PayRevisionAddModule,
    PayRevisionVerifyModule,
    PayRevisionApproveModule,
    PayRevisionViewModule,
    TimesheetListModule,
    TimesheetAddModule,
    TimesheetEditModule,
    StaffEOSModule,
    TimesheetVerifyModule,
    TimesheetApproveModule,
    TimesheetViewModule,
    VerifyMiscellaneousPaymentModule,
    ApproveMiscellaneousPaymentModule,
    ViewMiscellaneousPaymentModule,
    MiscPaymentGstListModule,
    MiscPaymentGstAddModule,
    MiscPaymentGstEditModule,
    PayrollListModule,
    PayrollAddModule,
    PayrollVerifyModule,
    PayrollApproveModule,
    PayrollViewModule,
    AccountsModule,
    ArticleListModule,
    ArticleAddModule,

    DealerModule,
    CompanyMasterModule,
    ArticleProductionViewModule,
    PackProductionViewModule,
    StockMovementViewModule,
    TransferOutViewFormModule,
    StockViewListModule,
    CategoryModule,
    TrialBalanceReportModule,
    ArticleEditModule,
    PackingModule,
    PackingAddModule,
    PackingEditModule,
    ArticleStockViewModule,
    TransferInViewModule,

    CartonStockViewModule,
    UserRoleModule,
    UserLevelNewFormModule,
    UserLevelEditFormModule,
    UserModule,
    UserNewFormModule,
    UserEditFormModule,

    EditCreditNoteModule,
    LedgerStatementModule,
    AddDebitModule,
    EditDebitModule,
    ViewDebitModule,
    InvoiceListModule,
    AddInvoiceModule,
    EditInvoiceModule,
    ViewInvoiceModule,
    CustomerReceiptsModule,
    AddCutomerReceiptModule,
    EditCustomerReceiptModule,
    ViewCustomerReceiptModule,
    JournalBookModule,
    PayrollEditModule,
    EmployeeSalarySettingsModule,
    EmployeeSalarySettingsEditModule,
    SalaryHeadListModule,
    SalaryHeadAddModule,
    SalaryHeadEditModule,

    EmployeeSalarySettingsAddModule,
    SupplierPaymentListModule,
    PurchaseInvoiceListModule,
    AddPurchaseInvoiceModule,
    EditPurchaseInvoiceModule,
    AddSupplierPaymentModule,
    EditSupplierPaymentModule,
    ListSalaryPaymentModule,
    AddSalaryPaymentModule,
    ArticleProductionViewModule,
    BoxProductionViewModule,
    PaytimeEntryModule,
    PrePaymentAddModule,
    PrePaymentListModule,
    PrePaymentEditModule,
    PrePaymentGstListModule,
    PrePaymentGstAddModule,
    PrePaymentGstEditModule,
    CashBookModule,
    ProfitAndLossModule,
    BalanceSheetModule,
    SupplierReportModule,
    CustomerReportModule,
    AgedReceivablesModule,
    AgedPayablesModule,
    SupplierStatementDetailsModule,
    CustomerStatementDetailsModule,
    AgedReceivableDetailsModule,
    AgedPayableDetailsModule,
    ViewSalaryAdvanceModule,
    InputVatModule,
    OutputVatModule,
    VatReturnModule,
    PurchaseOrderModule,
    PurchaseOrderEditFormModule,
    PrepaymentPostingListModule,
    PrepaymentPostingAddModule,
    PrepaymentPostingEditModule,
    ItemsListModule,
    SubCategoryListModule,
    DepartmentEditModule,
    DepartmentListModule,
    GstClassListModule,
    GstClassEditModule,
    CategoryListModule,
    SubcategoryEditModule,
    ItemcategoryEditModule,
    ItemProperty1EditModule,
    ItemProperty2EditModule,
    ItemProperty3EditModule,
    ItemProperty4EditModule,
    ItemProperty5EditModule,
    PaySlipModule,
    TransferOutInventoryModule,
    TransferOutInventoryAddModule,
    ReasonEditModule,
    EPFRegisterReportModule,
    WageRegisterModule,
    ESIModule,
    TransferInInventoryModule,
    TransferInInventoryFormModule,
    AttendanceSheetModule,
    ItemQuantityStockModule,
    ItemStockValueModule,
    DeliveryNoteModule,
    QuotationModule,
    QuotationFormModule,
    StockMovementReportModule,
    SalesOrderModule,
    SalesOrderFormModule,
    InvoiceDeliveryModule,
    InvoiceDeliveryFormModule,
    ItemStorePricesLogModule,
    ItemStorePricesModule,
    ItemStorePriceVerifyApproveModule,
    PhysicalInventoryModule,
    PhysicalInventoryFormModule,
    DeliveryReturnModule,
    DeliveryReturnAddModule,
    DeliveryReturnEditModule,
    DeliveryAddressModule,
    ChangePasswordModule,
    SecurityPolicyModule,
    BankReconciliationAddModule,
    PurchaseReturnDebitModule,
    PurchaseReturnDebitFormModule,
    InvoiceTrOutModule,
    InvoiceTrOutAddModule,
    EditInvoiceTrOutModule,
    ViewInvoiceTrOutModule,
    StateEditModule,
    SettingsListModule,
    GstReportModule,
    LedgerSettingsListModule,
    GstReportB2CLModule,
    UomEditModule,
    GstReportCDNRModule,
    ProductionJvListModule,
    ProductionJvAddModule,
    ProductionJvViewModule,
    BoxproductionJvAddModule,
    ArticleproductionJvListModule,
    ArticleproductionJvViewModule,
    BoxproductionJvViewModule,
    StockViewModule,
    SaleReturnModule,
    SaleReturnFormModule,
    CustomDatePopupModule,
    MiscellaneousInvoiceModule,
    MiscellaneousInvoiceAddModule,
    MiscellaneousInvoiceEditModule,
    MiscellaneousPurchaseModule,
    MiscellaneousPurchaseAddModule,
    MiscellaneousPurchaseEditModule,
    SalesOrderFinancePopupFormModule,
    SalaryWPSModule,
    ProfitAndLossBranchModule,
    SupplierFinListModule,
    SupplierFinFormModule,
    SupplierFinEditModule,
    PayrollViewReportModule,
    InvoiceRetailModule,
    AddInvoiceRetailModule,
    EditItemStorePropertyModule,
    MiscPurchaseInvoiceModule,
    MiscPurchInvoiceFormModule,
    EditPromotionModule,
    MiscellaneousSalesInvoiceModule,
    MiscellaneousSalesInvoiceFormModule,
    StorewiseStockViewModule,
    ViewPromotionWizardModule,
    SalesSummaryModule,
    SalesDetailModule,
    ConsignmentSummaryModule,
    ConsignmentReturnDetailModule,
    ItemwisesalesModule,
    ItemWiseSalesSummaryModule,
    DiscountWiseSalesModule,
    ViewPromotionWizardModule,
    TenderModule,
    TenderSummaryModule,
    ZReportModule,
    SalesInvoiceRetailModule,
    AddSalesInvoiceRetailModule,
    ClinicianMasterModule,
    ClinicianEditFormModule,
    ClinicianNewFormModule,
    CPTMasterModule,
    CptMasterNewFormModule,
    CptMasterEditFormModule,
    DepartmentGroupModule,
    TrialBalanceFinDimensionModule,
    ERPJVModule,
    DenialListModule,
    DenialNewFormModule,
    ProfitAndLossDimensionModule,
    BalanceSheetDimensionModule,
    ARReportPageModule,
    ARManualMatchingModule,
    TrialBalanceDimensionAdvanceModule,
    LedgerStatementDimensionModule,
    BarcodePrintModule,
    TrialBalanceBranchWiseModule,
    DistrictModule,
    DistrictFormModule,
    DashboardMarkModule,
    PurchaseReportModule,
    ItemwisePurchaseReportModule,
    TimesheetReportModule,
    PayrollReportModule,
    PayrollOtReportModule,
    LeavelistModule,
    FinalSettlementReportModule,
    RefundModule,
    RefundAddModule,
    RefundEditModule,
    SupplierwiseSalesModule,
    ProfitLossDepartmentwiseModule,
    EmailSettingModule,
    EmailSettingFormModule,
    SalesReportModule,
    PurchaseReportMarkModule,
    TransferOutInventoryMarkModule,
    TransferOutInventoryAddMarkModule,
    OrderReportModule,
    StockReportModule,
    TransferOutReportModule,
    OrderDetailsReportModule,
    DispatchReportModule,
    DispatchDetailsReportModule,
    DispatchSalesThroughReportModule,
    DispatchStateWiseReportModule,
    DispatchYearlyReportModule,
    DispatchTallyFormatModule,
    TopMovingReportModule,
    AgeWisePendingReportModule,
    AgeWiseReportModule,
    ArticleStockReportModule,
    MultiboxReportModule,
    PendingActivityModule,
    EditedAttendanceModule,
    LateComerListModule,
    AbsentListModule,
    ExcessBreaksModule,
    StaffShiftChangeReportModule,
    ShiftMasterModule,
    ShiftMasterAddModule,
    ShiftMasterEditModule,
    ExcessBreakDetailsModule,
  ],

  providers: [
    AuthService,
    ScreenService,
    AppInfoService,
    ThemeService,
    DataService,
    ToastService,
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
