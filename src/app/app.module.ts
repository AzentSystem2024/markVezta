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
import { AnalyticsDashboardModule } from './features/settings/pages/dashboard/analytics-dashboard/analytics-dashboard.component';
import { ThemeService } from './services';
import { DxFormModule } from 'devextreme-angular';
import { ReactiveFormsModule } from '@angular/forms';
import { TaskListModule } from 'src/app/components/library/task-list-grid/task-list-grid.component';
import { DepartmentListModule } from './features/master-data/pages/item-department/item-department-list/department-list.component';
import { DepartmentFormModule } from './features/master-data/pages/item-department/item-department-add-form/department-form.component';
import { CountryListModule } from './features/master-data/pages/country/country-list/country-list.component';
import { CountryFormModule } from './features/master-data/pages/country/country-add-form/country-form.component';
import { ItemBrandListModule } from './features/master-data/pages/item-brand/item-brand-list/item-brand-list.component';
import { ItmBrandFormModule } from './features/master-data/pages/item-brand/itm-brand-form/itm-brand-form.component';
import { CurrencyListModule } from './features/master-data/pages/currency/currency-list/currency-list.component';
import { CurrencyFormModule } from './features/master-data/pages/currency/currency-add-form/currency-form.component';
import { CategoryListModule } from './features/master-data/pages/category/category-list/category-list.component';
import { CategoryFormModule } from './features/master-data/pages/item-category/item-category-add-form/category-form.component';
import { VatClassFinanceModule } from './features/master-data/pages/vat-class-finance/vat-class-finance-list/vat-class-finance.component';
import { VatCalssFinanceFormModule } from './features/master-data/pages/vat-class-finance/vat-class-finance-add-form/vat-calss-finance-form.component';
import { PaymentTermsListModule } from './features/master-data/pages/payment-terms/payment-terms-list/payment-terms-list.component';
import { PaymentTermsFormModule } from './features/master-data/pages/payment-terms/payment-terms-add-form/payment-terms-form.component';
import { DeliveryTermsListModule } from './features/master-data/pages/delivery-terms/delivery-terms-list/delivery-terms-list.component';
import { DeliveryTermsFormModule } from './features/master-data/pages/delivery-terms/delivery-terms-add-form/delivery-terms-form.component';
import { StoresFormModule } from './features/master-data/pages/stores/stores-add-form/stores-form.component';
import { SupplierListModule } from './features/master-data/pages/supplier/supplier-list/supplier-list.component';
import { SupplierFormModule } from './features/master-data/pages/supplier/supplier-add-form/supplier-form.component';
import { StateListModule } from './features/master-data/pages/state/state-list/state-list.component';
import { StateFormModule } from './features/master-data/pages/state/state-add-form/state-form.component';
import { ItemProperty1ListModule } from './features/master-data/pages/item-property1/item-property1-list/item-property1-list.component';
import { ItemProperty2ListModule } from './features/master-data/pages/item-property2/item-property2-list/item-property2-list.component';
import { ItemProperty1FormModule } from './features/master-data/pages/item-property1/item-property1-add-form/item-property1-form.component';
import { ItemProperty2FormModule } from './features/master-data/pages/item-property2/item-property2-add-form/item-property2-form.component';
import { SalesmanListModule } from './features/master-data/pages/salesman/salesman-list/salesman-list.component';
import { SalesmanFormModule } from './features/master-data/pages/salesman/salesman-add-form/salesman-form.component';
import { LandedCostListModule } from './features/master-data/pages/landed-cost/landed-cost-list/landed-cost-list.component';
import { TendersListModule } from './features/master-data/pages/tenders/tenders-list/tenders-list.component';
import { TendersFormModule } from './features/master-data/pages/tenders/tenders-add-form/tenders-form.component';
import { LandedCostFormModule } from './features/master-data/pages/landed-cost/landed-cost-add-form/landed-cost-form.component';
import { ReasonsListModule } from './features/master-data/pages/reasons/reasons-list/reasons-list.component';
import { ReasonsFormModule } from './features/master-data/pages/reasons/reasons-add-form/reasons-form.component';
import { ItemsListModule } from './features/master-data/pages/items/items-list/items-list.component';
import { ItemsFormModule } from './features/master-data/pages/items/items-add-form/items-form.component';
import { SubCategoryListModule } from './features/master-data/pages/item-sub-category/item-sub-category-list/subcategory-list.component';
import { SubCategoryFormModule } from './features/master-data/pages/item-sub-category/item-sub-category-add-form/subcategory-form.component';
import { UomListModule } from './features/master-data/pages/uom/uom-list/uom-list.component';
import { UomAddFormModule } from './features/master-data/pages/uom/uom-add-form/uom-add-form.component';
import { PackingFormModule } from './features/master-data/pages/item-packing/packing-add-form/packing-add-form.component';
import { PackingListModule } from './features/master-data/pages/item-packing/packing-list/packing-list.component';
import { ItemsEditFormModule } from './features/master-data/pages/items/items-edit-form/items-edit-form.component';
import { StoreItemsModule } from './features/master-data/pages/store-items/store-items/store-items.component';
import { StoreItemsListModule } from './features/master-data/pages/store-items/store-items-list/store-items-list.component';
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
import { StoreItemsAddFormModule } from './features/master-data/pages/store-items/store-items-add-form/store-items-add-form.component';
import { ItemStorePropertiesLogModule } from './features/operations/pages/item-store-properties/item-store-properties-log/item-store-properties-log.component';
import { ItemStorePropertiesEditModule } from './features/operations/pages/item-store-properties/item-store-properties-edit/item-store-properties-edit.component';
import { UserLevelsModule } from './features/master-data/pages/user-levels/user-levels-list/user-levels.component';
import { UserLevelsFormModule } from './features/master-data/pages/user-levels/user-levels-add-form/user-levels-form.component';
import { UserLevelsEditFormModule } from './features/master-data/pages/user-levels/user-levels-edit-form/user-levels-edit-form.component';
import { PurchaseOrderNewFormModule } from 'src/app/features/operations/pages/purchase-order/purchase-order-new-form/purchase-order-new-form.component';
import { PurchaseOrderEditFormModule } from 'src/app/features/operations/pages/purchase-order/purchase-order-edit-form/purchase-order-edit-form.component';
import { PurchaseOrderVerifyFormModule } from 'src/app/features/operations/pages/purchase-order/purchase-order-verify-form/purchase-order-verify-form.component';
import { PurchaseOrderApproveFormModule } from 'src/app/features/operations/pages/purchase-order/purchase-order-approve-form/purchase-order-approve-form.component';
import { PurchaseOrderViewFormModule } from 'src/app/features/operations/pages/purchase-order/purchase-order-view-form/purchase-order-view-form.component';
import { DocumentTemplatesListModule } from './features/settings/pages/document-templates/document-templates-list/document-templates-list.component';
import { RouteReuseStrategy } from '@angular/router';
import { CustomReuseStrategy } from './custome-reuse-strategy';
import { GrnModule } from './features/operations/pages/grn/grn/grn.component';
import { GrnNewFormModule } from 'src/app/features/operations/pages/grn/grn-new-form/grn-new-form.component';
import { GrnEditFormModule } from 'src/app/features/operations/pages/grn/grn-edit-form/grn-edit-form.component';
import { GrnVerifyFormModule } from 'src/app/features/operations/pages/grn/grn-verify-form/grn-verify-form.component';
import { GrnApproveFormModule } from 'src/app/features/operations/pages/grn/grn-approve-form/grn-approve-form.component';
import { GrnViewFormModule } from 'src/app/features/operations/pages/grn/grn-view-form/grn-view-form.component';
import { PurchaseReturnNewFormModule } from './features/operations/pages/purchase-return/purchase-return-new-form/purchase-return-new-form.component';
import { PurchaseReturnEditFormModule } from './features/operations/pages/purchase-return/purchase-return-edit-form/purchase-return-edit-form.component';
import { PurchaseReturnVerifyFormModule } from './features/operations/pages/purchase-return/purchase-return-verify-form/purchase-return-verify-form.component';
import { PurchaseReturnViewFormModule } from './features/operations/pages/purchase-return/purchase-return-view-form/purchase-return-view-form.component';
import { TransferOutModule } from './features/operations/pages/transfer-out/transfer-out-list/transfer-out.component';
import { TransferOutNewFormModule } from './features/operations/pages/transfer-out/transfer-out-new-form/transfer-out-new-form.component';
import { TransferOutEditFormModule } from './features/operations/pages/transfer-out/transfer-out-edit-form/transfer-out-edit-form.component';
import { TransferOutVerifyFormModule } from './features/operations/pages/transfer-out/transfer-out-verify-form/transfer-out-verify-form.component';
import { TransferOutApproveFormModule } from './features/operations/pages/transfer-out/transfer-out-approve-form/transfer-out-approve-form.component';
import { TransferOutViewFormModule } from './features/operations/pages/transfer-out/transfer-out-view-form/transfer-out-view-form.component';
import { TransferInModule } from './features/operations/pages/transfer-in/transfer-in-list/transfer-in.component';
import { TransferInNewFormModule } from './features/operations/pages/transfer-in/transfer-in-new-form/transfer-in-new-form.component';
import { TransferInEditFormModule } from './features/operations/pages/transfer-in/transfer-in-edit-form/transfer-in-edit-form.component';
import { TransferInViewFormModule } from './features/operations/pages/transfer-in/transfer-in-view-form/transfer-in-view-form.component';
import { ItemStorePricesModule } from './features/operations/pages/change-price/item-store-prices/item-store-prices.component';
import { ItemStorePricesEditModule } from './features/operations/pages/change-price/item-store-prices-edit/item-store-prices-edit.component';
import { ItemStorePriceVerifyApproveModule } from './features/operations/pages/change-price/item-store-price-verify-approve/item-store-price-verify-approve.component';
import { ItemStorePriceViewModule } from './features/operations/pages/change-price/item-store-price-view/item-store-price-view.component';
import { ItemStorePriceApproveModule } from './features/operations/pages/change-price/item-store-price-approve/item-store-price-approve.component';
import { PromotionSchemaLogModule } from './features/operations/pages/promotion/promotion-schema-log/promotion-schema-log.component';
import { PromotionSchemaEditModule } from './features/operations/pages/promotion/promotion-schema-edit/promotion-schema-edit.component';
import { PromotionModule } from './features/operations/pages/promotion/promotion-add/promotion.component';
import { PromotionPopupModule } from './features/operations/pages/promotion/promotion-popup/promotion-popup.component';
import { PromotionLogModule } from './features/operations/pages/promotion/promotion-log/promotion-log.component';
import { PromotionEditModule } from './features/operations/pages/promotion/promotion-edit/promotion-edit.component';
import { PromotionVerifyModule } from './features/operations/pages/promotion/promotion-verify/promotion-verify.component';
import { PromotionApproveModule } from './features/operations/pages/promotion/promotion-approve/promotion-approve.component';
import { PromotionViewModule } from './features/operations/pages/promotion/promotion-view/promotion-view.component';
import { StockViewListModule } from './features/inventory/pages/stock-view-list/stock-view-list.component';
import { SupplierEditModule } from './features/master-data/pages/supplier/supplier-edit-form/supplier-edit.component';
import { LandedCostEditModule } from './features/master-data/pages/landed-cost/landed-cost-edit/landed-cost-edit.component';
import { InterStoreTransferListModule } from './features/operations/pages/inter-store-transfer/inter-store-transfer-list/inter-store-transfer-list.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './services/auth.interceptor';
import { DesignationModule } from './features/master-data/pages/designation/designation-list/designation.component';
import { SalaryHeadsModule } from './features/master-data/pages/salary-heads/salary-heads-list/salary-heads.component';
import { AdvanceTypesModule } from './features/master-data/pages/advance-types/advance-types-list/advance-types.component';
import { PayRevisionModule } from './features/master-data/pages/pay-revision/pay-revision-list/pay-revision.component';
import { PayRevisionEditModule } from './features/master-data/pages/pay-revision/pay-revision-edit/pay-revision-edit.component';
import { PayRevisionAddModule } from './features/master-data/pages/pay-revision/pay-revision-add/pay-revision-add.component';
import { PayRevisionVerifyModule } from './features/master-data/pages/pay-revision/pay-revision-verify/pay-revision-verify.component';
import { PayRevisionApproveModule } from './features/master-data/pages/pay-revision/pay-revision-approve/pay-revision-approve.component';
import { PayRevisionViewModule } from './features/master-data/pages/pay-revision/pay-revision-view/pay-revision-view.component';
import { VerifyMiscellaneousPaymentModule } from './features/accounts/pages/miscellaneous-payment/verify-miscellaneous-payment/verify-miscellaneous-payment.component';
import { ApproveMiscellaneousPaymentModule } from './features/accounts/pages/miscellaneous-payment/approve-miscellaneous-payment/approve-miscellaneous-payment.component';
import { ViewMiscellaneousPaymentModule } from './features/accounts/pages/miscellaneous-payment/view-miscellaneous-payment/view-miscellaneous-payment.component';
import { ArticleListModule } from './features/master-data/pages/article/article-list/article-list.component';
import { ArticleAddModule } from './features/master-data/pages/article/article-add-form/article-add.component';
import { ArticleBrandModule } from './features/master-data/pages/article-brand/article-brand-list/article-brand.component';
import { ArticleColorModule } from './features/master-data/pages/article-color/article-color-list/article-color.component';
import { ArticleTypeModule } from './features/master-data/pages/article-type/article-type-list/article-type.component';
import { DealerModule } from './features/master-data/pages/dealer/dealer-list/dealer.component';
import { CompanyMasterModule } from './features/master-data/pages/company-master/company-master-list/company-master.component';
import { ArticleEditModule } from './features/master-data/pages/article/article-edit-form/article-edit.component';
import { CategoryModule } from './features/master-data/pages/article-category/category/category.component';
import { PackingModule } from './features/master-data/pages/packing/packing-list/packing.component';
import { PackingAddModule } from './features/master-data/pages/packing/packing-add-form/packing-add.component';
import { ArticleProductionViewModule } from './features/operations/pages/article-production-jv/article-production-view/article-production-view.component';
import { PackProductionViewModule } from './features/operations/pages/production-jv/pack-production-view/pack-production-view.component';
import { StockMovementViewModule } from './features/inventory/pages/stock-movement-report/stock-movement-view/stock-movement-view.component';
import { PackingEditModule } from './features/master-data/pages/packing/packing-edit-form/packing-edit.component';
import { ArticleStockViewModule } from './features/inventory/pages/article-stock-view/article-stock-view.component';
import { CartonStockViewModule } from './features/inventory/pages/carton-stock-view/carton-stock-view.component';
import { TransferInViewModule } from './features/operations/pages/transfer-in/transfer-in-view/transfer-in-view.component';
import { UserRoleModule } from './features/master-data/pages/user-role/user-role-list/user-role.component';
import { UserLevelNewFormModule } from './features/master-data/pages/user-role/user-role-add-form/user-level-new-form.component';
import { UserLevelEditFormModule } from './features/master-data/pages/user-role/user-role-edit-form/user-level-edit-form.component';
import { UserModule } from './features/master-data/pages/user/user-list/user.component';
import { UserNewFormModule } from './features/master-data/pages/user/user-add-form/user-new-form.component';
import { UserEditFormModule } from './features/master-data/pages/user/user-edit-form/user-edit-form.component';
import { AddJournalVoucharModule } from './features/accounts/pages/journal-voucher/add-journal-vouchar/add-journal-vouchar.component';
import { EditJournalVoucherModule } from './features/accounts/pages/journal-voucher/edit-journal-voucher/edit-journal-voucher.component';
import { ViewJournalVoucherModule } from './features/accounts/pages/journal-voucher/view-journal-voucher/view-journal-voucher.component';
import { LedgerStatementModule } from './features/reports/pages/ledger-statement/ledger-statement.component';
import { EditCreditNoteModule } from './features/accounts/pages/credit-note/edit-credit-note/edit-credit-note.component';
import { AddDebitModule } from './features/accounts/pages/debit-note/add-debit/add-debit.component';
import { EditDebitModule } from './features/accounts/pages/debit-note/edit-debit/edit-debit.component';
import { ViewDebitModule } from './features/accounts/pages/debit-note/view-debit/view-debit.component';
import { InvoiceListModule } from './features/operations/pages/invoice/invoice-list/invoice-list.component';
import { AddInvoiceModule } from './features/operations/pages/invoice/add-invoice/add-invoice.component';
import { EditInvoiceModule } from './features/operations/pages/invoice/edit-invoice/edit-invoice.component';
import { ViewInvoiceModule } from './features/operations/pages/invoice/view-invoice/view-invoice.component';
import { CustomerReceiptsModule } from './features/operations/pages/customer-receipts/customer-receipts/customer-receipts.component';
import { AddCutomerReceiptModule } from './features/operations/pages/customer-receipts/add-cutomer-receipt/add-cutomer-receipt.component';
import { EditCustomerReceiptModule } from './features/operations/pages/customer-receipts/edit-customer-receipt/edit-customer-receipt.component';
import { ViewCustomerReceiptModule } from './features/operations/pages/customer-receipts/view-customer-receipt/view-customer-receipt.component';
import { TrialBalanceReportModule } from './features/reports/pages/trial-balance-report/trial-balance-report.component';
import { JournalBookModule } from './features/reports/pages/journal-book/journal-book.component';
import { CustomerEditFormModule } from './features/master-data/pages/customer/customer-edit-form/customer-edit-form.component';
import { CustomerListModule } from './features/master-data/pages/customer/customer-list/customer-list.component';
import { CustomerFormModule } from './features/master-data/pages/customer/customer-add-form/customer-form.component';
import { SupplierPaymentListModule } from './features/accounts/pages/supplier-payment/supplier-payment-list/supplier-payment-list.component';
import { AddSupplierPaymentModule } from './features/accounts/pages/supplier-payment/add-supplier-payment/add-supplier-payment.component';
import { PurchaseInvoiceListModule } from './features/operations/pages/purchase-invoice/purchase-invoice-list/purchase-invoice-list.component';
import { AddPurchaseInvoiceModule } from 'src/app/features/operations/pages/purchase-invoice/add-purchase-invoice/add-purchase-invoice.component';
import { EditPurchaseInvoiceModule } from 'src/app/features/operations/pages/purchase-invoice/edit-purchase-invoice/edit-purchase-invoice.component';
import { EditSupplierPaymentModule } from './features/accounts/pages/supplier-payment/edit-supplier-payment/edit-supplier-payment.component';
import { LeaveSalaryPaymentModule } from './features/accounts/pages/leave-salary-payment/leave-salary-payment.component';
import { BoxProductionViewModule } from './features/operations/pages/production-jv/box-production-view/box-production-view.component';
import { PrePaymentEditModule } from './features/accounts/pages/pre-payment/pre-payment-edit/pre-payment-edit.component';
import { CashBookModule } from './features/reports/pages/cash-book/cash-book.component';
import { BalanceSheetModule } from './features/reports/pages/balance-sheet/balance-sheet.component';
import { PrePaymentAddModule } from './features/accounts/pages/pre-payment/pre-payment-add/pre-payment-add.component';
import { PrePaymentListModule } from './features/accounts/pages/pre-payment/pre-payment-list/pre-payment-list.component';
import { ProfitAndLossModule } from './features/reports/pages/profit-and-loss/profit-and-loss.component';
import { SupplierReportModule } from './features/reports/pages/supplier-report/supplier-report.component';
import { CustomerReportModule } from './features/reports/pages/customer-report/customer-report.component';
import { AgedPayablesModule } from './features/reports/pages/aged-payables/aged-payables.component';
import { AgedReceivablesModule } from './features/reports/pages/aged-receivables/aged-receivables.component';
import { SupplierStatementDetailsModule } from './features/reports/pages/supplier-statement-details/supplier-statement-details.component';
import { CustomerStatementDetailsModule } from './features/reports/pages/customer-statement-details/customer-statement-details.component';
import { AgedReceivableDetailsModule } from './features/reports/pages/aged-receivable-details/aged-receivable-details.component';
import { AgedPayableDetailsModule } from './features/reports/pages/aged-payable-details/aged-payable-details.component';
import { ViewSalaryAdvanceModule } from './features/master-data/pages/salary-advance/view-salary-advance/view-salary-advance.component';
import { InputVatModule } from './features/reports/pages/input-vat/input-vat.component';
import { OutputVatModule } from './features/reports/pages/output-vat/output-vat.component';
import { VatReturnModule } from './features/reports/pages/vat-return/vat-return.component';
import { PurchaseOrderModule } from './features/operations/pages/purchase-order/purchase-order-list/purchase-order.component';
import { PrepaymentPostingListModule } from './features/accounts/pages/pre-payment-posting/prepayment-posting-list/prepayment-posting-list.component';
import { PrepaymentPostingAddModule } from './features/accounts/pages/pre-payment-posting/prepayment-posting-add/prepayment-posting-add.component';
import { PrepaymentPostingEditModule } from './features/accounts/pages/pre-payment-posting/prepayment-posting-edit/prepayment-posting-edit.component';
import { DepartmentEditModule } from './features/master-data/pages/item-department/item-department-edit-form/department-edit.component';
import { VatCalssFinanceEditModule } from './features/master-data/pages/vat-class-finance/vat-class-finance-edit-form/vat-calss-finance-edit.component';
import { SubcategoryEditModule } from './features/master-data/pages/item-sub-category/item-sub-category-edit-form/subcategory-edit.component';
import { ItemcategoryEditModule } from './features/master-data/pages/item-category/item-category-edit-form/itemcategory-edit.component';
import { ItemProperty1EditModule } from './features/master-data/pages/item-property1/item-property1-edit-form/item-property1-edit.component';
import { ItemProperty2EditModule } from './features/master-data/pages/item-property2/item-property2-edit-form/item-property2-edit.component';
import { ItemProperty3EditModule } from './features/master-data/pages/item-property3/item-property3-edit-form/item-property3-edit.component';
import { ItemProperty4EditModule } from './features/master-data/pages/item-property4/item-property4-edit-form/item-property4-edit.component';
import { ItemProperty5EditModule } from './features/master-data/pages/item-property5/item-property5-edit-form/item-property5-edit.component';
import { TransferOutInventoryAddModule } from './features/inventory/pages/transfer-out/transfer-out-inventory-add/transfer-out-inventory-add.component';
import { TransferInInventoryModule } from './features/inventory/pages/transfer-in/transfer-in-inventory/transfer-in-inventory.component';
import { TransferInInventoryFormModule } from './features/inventory/pages/transfer-in/transfer-in-inventory-form/transfer-in-inventory-form.component';
import { ReasonEditModule } from './features/master-data/pages/reasons/reasons-edit-form/reason-edit.component';
import { EPFRegisterReportModule } from './features/reports/pages/epf-register-report/epf-register-report.component';
import { ESIModule } from './features/reports/pages/esi/esi.component';
import { ItemQuantityStockModule } from './features/reports/pages/item-quantity-stock/item-quantity-stock.component';
import { ItemStockValueModule } from './features/reports/pages/item-stock-value/item-stock-value.component';
import { DeliveryNoteModule } from './features/operations/pages/delivery-note/delivery-note-list/delivery-note.component';
import { QuotationModule } from './features/operations/pages/quotation/quotation-list/quotation.component';
import { QuotationFormModule } from 'src/app/features/operations/pages/quotation/quotation-form/quotation-form.component';
import { StockMovementReportModule } from './features/inventory/pages/stock-movement-report/stock-movement-report/stock-movement-report.component';
import { SalesOrderFormModule } from './features/operations/pages/sales-order/sales-order-form/sales-order-form.component';
import { InvoiceDeliveryModule } from './features/operations/pages/invoice-delivery/invoice-delivery-list/invoice-delivery.component';
import { InvoiceDeliveryFormModule } from './features/operations/pages/invoice-delivery/invoice-delivery-form/invoice-delivery-form.component';
import { PhysicalInventoryModule } from './features/inventory/pages/physical-inventory/physical-inventory/physical-inventory.component';
import { PhysicalInventoryFormModule } from './features/inventory/pages/physical-inventory/physical-inventory-form/physical-inventory-form.component';
import { DeliveryReturnModule } from './features/operations/pages/delivery-return/delivery-return-list/delivery-return.component';
import { DeliveryReturnAddModule } from 'src/app/features/operations/pages/delivery-return/delivery-return-add/delivery-return-add.component';
import { DeliveryReturnEditModule } from 'src/app/features/operations/pages/delivery-return/delivery-return-edit/delivery-return-edit.component';
import { DeliveryAddressModule } from './features/master-data/pages/delivery-address/delivery-address-list/delivery-address.component';
import { ChangePasswordModule } from './features/settings/pages/change-password/change-password.component';
import { SecurityPolicyModule } from './features/settings/pages/security-policy/security-policy-list/security-policy.component';
import { ResetPasswordModule } from './features/settings/pages/auth/reset-password/reset-password.component';
import { BankReconciliationAddModule } from './features/accounts/pages/bank-reconciliation-add/bank-reconciliation-add.component';
import { PurchaseReturnDebitFormModule } from './features/operations/pages/purchase-return/purchase-return-debit-form/purchase-return-debit-form.component';
import { MiscPaymentGstListModule } from './features/accounts/pages/miscellaneous-payment/misc-payment-gst-list/misc-payment-gst-list.component';
import { MiscPaymentGstAddModule } from './features/accounts/pages/miscellaneous-payment/misc-payment-gst-add/misc-payment-gst-add.component';
import { MiscPaymentGstEditModule } from './features/accounts/pages/miscellaneous-payment/misc-payment-gst-edit/misc-payment-gst-edit.component';
import { PrePaymentGstListModule } from './features/accounts/pages/pre-payment/prepayment-gst-list/prepayment-gst-list.component';
import { PrePaymentGstAddModule } from './features/accounts/pages/pre-payment/prepayment-gst-add/prepayment-gst-add.component';
import { PrePaymentGstEditModule } from './features/accounts/pages/pre-payment/prepayment-gst-edit/prepayment-gst-edit.component';
import { InvoiceTrOutModule } from './features/operations/pages/invoice-tr-out/invoice-tr-out-list/invoice-tr-out.component';
import { InvoiceTrOutAddModule } from 'src/app/features/operations/pages/invoice-tr-out/invoice-tr-out-add/invoice-tr-out-add.component';
import { EditInvoiceTrOutModule } from 'src/app/features/operations/pages/invoice-tr-out/edit-invoice-tr-out/edit-invoice-tr-out.component';
import { ViewInvoiceTrOutModule } from 'src/app/features/operations/pages/invoice-tr-out/view-invoice-tr-out/view-invoice-tr-out.component';
import { StateEditModule } from './features/master-data/pages/state/state-edit-form/state-edit.component';
import { SettingsListModule } from './features/settings/pages/prefix-settings/settings-list/settings-list.component';
import { LedgerSettingsListModule } from './features/inventory/pages/ledger-settings/ledger-settings-list/ledger-settings-list.component';
import { GstReportModule } from './features/reports/pages/gst-report/gst-report.component';
import { GstReportB2CLModule } from './features/reports/pages/gst-report-b2-cl/gst-report-b2-cl.component';
import { GstReportCDNRModule } from './features/reports/pages/gst-report-cdnr/gst-report-cdnr.component';
import { UomEditModule } from './features/master-data/pages/uom/uom-edit-form/uom-edit.component';
import { ProductionJvAddModule } from './features/operations/pages/production-jv/production-jv-add/production-jv-add.component';
import { ProductionJvViewModule } from './features/operations/pages/production-jv/production-jv-view/production-jv-view.component';
import { BoxproductionJvAddModule } from './features/operations/pages/production-jv/boxproduction-jv-add/boxproduction-jv-add.component';
import { ArticleproductionJvListModule } from './features/operations/pages/article-production-jv/articleproduction-jv-list/articleproduction-jv-list.component';
import { ArticleproductionJvViewModule } from './features/operations/pages/article-production-jv/articleproduction-jv-view/articleproduction-jv-view.component';
import { BoxproductionJvViewModule } from './features/operations/pages/production-jv/boxproduction-jv-view/boxproduction-jv-view.component';
import { StockViewModule } from './features/inventory/pages/item-stock-view/stock-view/stock-view.component';
import { SaleReturnFormModule } from './features/operations/pages/sales-return/sale-return-form/sale-return-form.component';
import { CustomDatePopupModule } from './components/utils/custom-date-popup/custom-date-popup.component';
import { MiscellaneousInvoiceAddModule } from './features/operations/pages/miscellaneous-invoice/miscellaneous-invoice-add/miscellaneous-invoice-add.component';
import { MiscellaneousInvoiceEditModule } from './features/operations/pages/miscellaneous-invoice/miscellaneous-invoice-edit/miscellaneous-invoice-edit.component';
import { MiscellaneousPurchaseModule } from './features/operations/pages/misc-purchase/miscellaneous-purchase/miscellaneous-purchase.component';
import { MiscellaneousPurchaseAddModule } from './features/operations/pages/misc-purchase/miscellaneous-purchase-add/miscellaneous-purchase-add.component';
import { MiscellaneousPurchaseEditModule } from './features/operations/pages/misc-purchase/miscellaneous-purchase-edit/miscellaneous-purchase-edit.component';
import { TransferOutInventoryModule } from './features/inventory/pages/transfer-out/transfer-out-inventory/transfer-out-inventory.component';
import { ItemStorePricesLogModule } from './features/operations/pages/change-price/item-store-prices-log/item-store-prices-log.component';
import { PurchaseReturnDebitModule } from './features/operations/pages/purchase-return/purchase-return-debit/purchase-return-debit.component';
import { ProductionJvListModule } from './features/operations/pages/production-jv/production-jv-list/production-jv-list.component';
import { SaleReturnModule } from './features/operations/pages/sales-return/sale-return/sale-return.component';
import { MiscellaneousInvoiceModule } from './features/operations/pages/miscellaneous-invoice/miscellaneous-invoice-list/miscellaneous-invoice.component';
import { SalesOrderModule } from './features/operations/pages/sales-order/sales-order-list/sales-order.component';
import { SalesOrderFinancePopupFormModule } from './features/operations/pages/sales-order-finance/sales-order-finance-popup-form/sales-order-finance-popup-form.component';
import { ProfitAndLossBranchModule } from './features/reports/pages/profit-and-loss-branch/profit-and-loss-branch.component';
import { StoresListModule } from './features/master-data/pages/stores/stores-list/stores-list.component';
import { SupplierFinListModule } from './features/master-data/pages/supplier-finance/supplier-finance-list/supplier-fin-list.component';
import { SupplierFinFormModule } from './features/master-data/pages/supplier-finance/supplier-finance-add-form/supplier-fin-form.component';
import { SupplierFinEditModule } from './features/master-data/pages/supplier-finance/supplier-finance-edit-form/supplier-fin-edit.component';
import { PayrollViewReportModule } from './features/reports/pages/payroll-view-report/payroll-view-report.component';
import { InvoiceRetailModule } from './features/operations/pages/invoice/invoice-retail/invoice-retail.component';
import { AddInvoiceRetailModule } from './features/operations/pages/invoice/add-invoice-retail/add-invoice-retail.component';
import { EditItemStorePropertyModule } from './features/operations/pages/item-store-properties/edit-item-store-property/edit-item-store-property.component';
import { MiscPurchaseInvoiceModule } from 'src/app/features/operations/pages/misc-purchase-invoice/misc-purchase-invoice-list/misc-purchase-invoice.component';
import { MiscPurchInvoiceFormModule } from 'src/app/features/operations/pages/misc-purchase-invoice/misc-purch-invoice-form/misc-purch-invoice-form.component';
import { EditPromotionModule } from './features/operations/pages/promotion/edit-promotion/edit-promotion.component';
import { MiscellaneousSalesInvoiceModule } from './features/operations/pages/miscellaneous-sales-invoice/miscellaneous-sales-invoice-list/miscellaneous-sales-invoice.component';
import { MiscellaneousSalesInvoiceFormModule } from './features/operations/pages/miscellaneous-sales-invoice/miscellaneous-sales-invoice-form/miscellaneous-sales-invoice-form.component';
import { StorewiseStockViewModule } from './features/inventory/pages/store-wise-stock/storewise-stock-view/storewise-stock-view.component';
import { SalesSummaryModule } from './features/reports/pages/sales-summary/sales-summary.component';
import { SalesDetailModule } from './features/reports/pages/sales-detail/sales-detail.component';
import { ConsignmentSummaryModule } from './features/reports/pages/consignment-summary/consignment-summary.component';
import { ConsignmentReturnDetailModule } from './features/reports/pages/consignment-return-detail/consignment-return-detail.component';
import { ItemwisesalesModule } from './features/reports/pages/itemwisesales/itemwisesales.component';
import { ItemWiseSalesSummaryModule } from './features/reports/pages/item-wise-sales-summary/item-wise-sales-summary.component';
import { DiscountWiseSalesModule } from './features/reports/pages/discount-wise-sales/discount-wise-sales.component';
import { ViewPromotionWizardModule } from './features/operations/pages/promotion/view-promotion-wizard/view-promotion-wizard.component';
import { TenderModule } from './features/reports/pages/tender/tender.component';
import { TenderSummaryModule } from './features/reports/pages/tender-summary/tender-summary.component';
import { ZReportModule } from './features/reports/pages/zreport/zreport.component';
import { SalesInvoiceRetailModule } from './features/operations/pages/sales-invoice-retail/sales-invoice-retail-list/sales-invoice-retail.component';
import { AddSalesInvoiceRetailModule } from './features/operations/pages/sales-invoice-retail/add-sales-invoice-retail/add-sales-invoice-retail.component';
import { ClinicianMasterModule } from './features/master-data/pages/clinician-master/clinician-master-list/clinician-master.component';
import { ClinicianEditFormModule } from './features/master-data/pages/clinician-master/clinician-master-edit-form/clinician-edit-form.component';
import { ClinicianNewFormModule } from './features/master-data/pages/clinician-master/clinician-master-add-form/clinician-new-form.component';
import { CptMasterNewFormModule } from './features/master-data/pages/cpt-master/cpt-master-add-form/cpt-master-new-form.component';
import { CptMasterEditFormModule } from './features/master-data/pages/cpt-master/cpt-master-edit-form/cpt-master-edit-form.component';
import { CPTMasterModule } from './features/master-data/pages/cpt-master/cpt-master-list/cpt-master.component';
import { DepartmentGroupModule } from './features/master-data/pages/department-group/department-group-list/department-group.component';
import { TrialBalanceFinDimensionModule } from './features/reports/pages/trial-balance-fin-dimension/trial-balance-fin-dimension.component';
import { ERPJVModule } from './features/erp-integration/pages/erp-jv/erp-jv.component';
import { DenialListModule } from './features/master-data/pages/denial/denial-list/denial-list.component';
import { DenialNewFormModule } from './features/master-data/pages/denial/denial-add-form/denial-new-form.component';
import { ProfitAndLossDimensionModule } from './features/reports/pages/profit-and-loss-dimension/profit-and-loss-dimension.component';
import { BalanceSheetDimensionModule } from './features/reports/pages/balance-sheet-dimension/balance-sheet-dimension.component';
import { ARReportPageModule } from './features/reports/pages/ar-report-page/ar-report-page.component';
import { ARManualMatchingModule } from './features/erp-integration/pages/ar-manual-matching/ar-manual-matching.component';
import { LedgerStatementDimensionModule } from './features/reports/pages/ledger-statement-dimension/ledger-statement-dimension.component';
import { TrialBalanceDimensionAdvanceModule } from './features/reports/pages/trial-balance-dimension-advance/trial-balance-dimension-advance.component';
import { BarcodePrintModule } from './features/operations/pages/barcode-print/barcode-print.component';
import { TrialBalanceBranchWiseModule } from './features/reports/pages/trial-balance-branch-wise/trial-balance-branch-wise.component';
import { DistrictModule } from './features/master-data/pages/district/district-list/district.component';
import { DistrictFormModule } from './features/master-data/pages/district/district-add-form/district-form.component';
import { DashboardMarkModule } from './features/settings/pages/dashboard/dashboard-mark/dashboard-mark.component';
import { PurchaseReportModule } from './features/reports/pages/purchase-report/purchase-report.component';
import { ItemwisePurchaseReportModule } from './features/reports/pages/itemwise-purchase-report/itemwise-purchase-report.component';
import { AnalyticsDashboardVeztaMedicalComponent } from './features/settings/pages/dashboard/analytics-dashboard-vezta-medical/analytics-dashboard-vezta-medical.component';
import { RefundModule } from './features/accounts/pages/deposit/refund/refund.component';
import { RefundAddModule } from './features/accounts/pages/deposit/refund-add/refund-add.component';
import { RefundEditModule } from './features/accounts/pages/deposit/refund-edit/refund-edit.component';
import { SupplierwiseSalesModule } from './features/reports/pages/supplierwise-sales/supplierwise-sales.component';
import { ProfitLossDepartmentwiseModule } from './features/reports/pages/profit-loss-departmentwise/profit-loss-departmentwise.component';
import { EmailSettingModule } from './features/settings/pages/email-settings/email-setting/email-setting.component';
import { EmailSettingFormModule } from './features/settings/pages/email-settings/email-setting-form/email-setting-form.component';
import { NewOrderModule } from './features/despatch/pages/order/new-order/new-order.component';
import { SalesReportModule } from './features/reports/pages/sales-report/sales-report.component';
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
import { PendingActivityModule } from './features/settings/pages/pending-activity/pending-activity.component';
import { ApListPageModule } from './features/erp-integration/pages/ap-list-page/ap-list-page.component';
import { InventoryListPageModule } from './features/erp-integration/pages/inventory-list-page/inventory-list-page.component';
import { ShiftMasterModule } from './features/reports/pages/shift-master/shift-master/shift-master.component';
import { ShiftMasterAddModule } from './features/reports/pages/shift-master/shift-master-add/shift-master-add.component';
import { ShiftMasterEditModule } from './features/reports/pages/shift-master/shift-master-edit/shift-master-edit.component';

@NgModule({
  declarations: [AppComponent, AnalyticsDashboardVeztaMedicalComponent],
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
    VatClassFinanceModule,
    VatCalssFinanceFormModule,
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
    AdvanceTypesModule,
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
    VerifyMiscellaneousPaymentModule,
    ApproveMiscellaneousPaymentModule,
    ViewMiscellaneousPaymentModule,
    MiscPaymentGstListModule,
    MiscPaymentGstAddModule,
    MiscPaymentGstEditModule,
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

    AddJournalVoucharModule,
    EditJournalVoucherModule,
    ViewJournalVoucherModule,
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

    SupplierPaymentListModule,
    PurchaseInvoiceListModule,
    AddPurchaseInvoiceModule,
    EditPurchaseInvoiceModule,
    AddSupplierPaymentModule,
    EditSupplierPaymentModule,
    ArticleProductionViewModule,
    BoxProductionViewModule,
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
    VatClassFinanceModule,
    VatCalssFinanceEditModule,
    CategoryListModule,
    SubcategoryEditModule,
    ItemcategoryEditModule,
    ItemProperty1EditModule,
    ItemProperty2EditModule,
    ItemProperty3EditModule,
    ItemProperty4EditModule,
    ItemProperty5EditModule,
    TransferOutInventoryModule,
    TransferOutInventoryAddModule,
    ReasonEditModule,
    EPFRegisterReportModule,
    ESIModule,
    TransferInInventoryModule,
    TransferInInventoryFormModule,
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
    ShiftMasterModule,
    ShiftMasterAddModule,
    ShiftMasterEditModule,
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