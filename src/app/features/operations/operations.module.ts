import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OperationsRoutingModule } from './operations-routing.module';
import { AccountsModule } from 'src/app/features/accounts/accounts.module';
import {
  DxDataGridModule,
  DxButtonModule,
  DxPopupModule,
  DxTextBoxModule,
  DxFormModule,
  DxCheckBoxModule,
  DxValidatorModule,
  DxValidationGroupModule,
  DxTabPanelModule,
  DxSelectBoxModule,
  DxTreeListModule,
  DxLoadPanelModule,
  DxLoadIndicatorModule,
  DxNumberBoxModule,
  DxTagBoxModule,
  DxDateBoxModule,
  DxTextAreaModule,
  DxRadioGroupModule,
  DxFileUploaderModule,
  DxProgressBarModule,
  DxDropDownBoxModule,
  DxToolbarModule,
  DxTabsModule,
  DxTemplateModule,
  DxToastModule,
  DxSwitchModule,
  DxDraggableModule,
  DxSortableModule,
  DxDateRangeBoxModule,
  DxBoxModule,
  DxListModule,
} from 'devextreme-angular';
import { FormPopupModule, FormTextboxModule } from 'src/app/components';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CustomDatePopupModule } from 'src/app/components/utils/custom-date-popup/custom-date-popup.component';
import {
  DxoItemModule,
  DxoFormItemModule,
  DxoLookupModule,
  DxiItemModule,
  DxiGroupModule,
  DxoSummaryModule,
} from 'devextreme-angular/ui/nested';
import { DevexpressReportingModule, DxReportViewerModule } from 'devexpress-reporting-angular';
import { HttpClientModule } from '@angular/common/http';
import { ArticleProductionViewComponent } from './pages/article-production-jv/article-production-view/article-production-view.component';
import { ArticleproductionJvListComponent } from './pages/article-production-jv/articleproduction-jv-list/articleproduction-jv-list.component';
import { ArticleproductionJvViewComponent } from './pages/article-production-jv/articleproduction-jv-view/articleproduction-jv-view.component';
import { BarcodePrintComponent } from './pages/barcode-print/barcode-print.component';
import { ItemStorePriceApproveComponent } from './pages/change-price/item-store-price-approve/item-store-price-approve.component';
import { ItemStorePriceVerifyApproveComponent } from './pages/change-price/item-store-price-verify-approve/item-store-price-verify-approve.component';
import { ItemStorePriceViewComponent } from './pages/change-price/item-store-price-view/item-store-price-view.component';
import { ItemStorePricesComponent } from './pages/change-price/item-store-prices/item-store-prices.component';
import { ItemStorePricesEditComponent } from './pages/change-price/item-store-prices-edit/item-store-prices-edit.component';
import { ItemStorePricesLogComponent } from './pages/change-price/item-store-prices-log/item-store-prices-log.component';
import { PriceVerifyApproveComponent } from './pages/change-price/price-verify-approve/price-verify-approve.component';
import { DeliveryNoteFormComponent } from './pages/delivery-note/delivery-note-form/delivery-note-form.component';
import { DeliveryNoteComponent } from './pages/delivery-note/delivery-note-list/delivery-note.component';
import { DeliveryNoteFinanceComponent } from './pages/delivery-note-finance/delivery-note-finance-list/delivery-note-finance.component';
import { DeliveryNoteFormFinanceComponent } from './pages/delivery-note-finance/delivery-note-form/delivery-note-form-finance.component';
import { DeliveryReturnAddComponent } from './pages/delivery-return/delivery-return-add/delivery-return-add.component';
import { DeliveryReturnEditComponent } from './pages/delivery-return/delivery-return-edit/delivery-return-edit.component';
import { DeliveryReturnComponent } from './pages/delivery-return/delivery-return-list/delivery-return.component';
import { GrnComponent } from './pages/grn/grn/grn.component';
import { GrnApproveFormComponent } from './pages/grn/grn-approve-form/grn-approve-form.component';
import { GrnEditFormComponent } from './pages/grn/grn-edit-form/grn-edit-form.component';
import { GrnNewFormComponent } from './pages/grn/grn-new-form/grn-new-form.component';
import { GrnVerifyFormComponent } from './pages/grn/grn-verify-form/grn-verify-form.component';
import { GrnViewFormComponent } from './pages/grn/grn-view-form/grn-view-form.component';
import { InterStoreTransferListComponent } from './pages/inter-store-transfer/inter-store-transfer-list/inter-store-transfer-list.component';
import { AddInvoiceComponent } from './pages/invoice/add-invoice/add-invoice.component';
import { AddInvoiceRetailComponent } from './pages/invoice/add-invoice-retail/add-invoice-retail.component';
import { EditInvoiceComponent } from './pages/invoice/edit-invoice/edit-invoice.component';
import { InvoiceListComponent } from './pages/invoice/invoice-list/invoice-list.component';
import { InvoicePdfComponent } from './pages/invoice/invoice-pdf/invoice-pdf.component';
import { InvoicePdfViewComponent } from './pages/invoice/invoice-pdf-view/invoice-pdf-view.component';
import { InvoiceRetailComponent } from './pages/invoice/invoice-retail/invoice-retail.component';
import { ViewInvoiceComponent } from './pages/invoice/view-invoice/view-invoice.component';
import { InvoiceDeliveryFormComponent } from './pages/invoice-delivery/invoice-delivery-form/invoice-delivery-form.component';
import { InvoiceDeliveryComponent } from './pages/invoice-delivery/invoice-delivery-list/invoice-delivery.component';
import { EditInvoiceTrOutComponent } from './pages/invoice-tr-out/edit-invoice-tr-out/edit-invoice-tr-out.component';
import { InvoiceTrOutAddComponent } from './pages/invoice-tr-out/invoice-tr-out-add/invoice-tr-out-add.component';
import { InvoiceTrOutComponent } from './pages/invoice-tr-out/invoice-tr-out-list/invoice-tr-out.component';
import { ViewInvoiceTrOutComponent } from './pages/invoice-tr-out/view-invoice-tr-out/view-invoice-tr-out.component';
import { EditItemStorePropertyComponent } from './pages/item-store-properties/edit-item-store-property/edit-item-store-property.component';
import { ItemStorePropertiesComponent } from './pages/item-store-properties/item-store-properties-add/item-store-properties.component';
import { ItemStorePropertiesEditComponent } from './pages/item-store-properties/item-store-properties-edit/item-store-properties-edit.component';
import { ItemStorePropertiesLogComponent } from './pages/item-store-properties/item-store-properties-log/item-store-properties-log.component';
import { MiscellaneousPurchaseComponent } from './pages/misc-purchase/miscellaneous-purchase/miscellaneous-purchase.component';
import { MiscellaneousPurchaseAddComponent } from './pages/misc-purchase/miscellaneous-purchase-add/miscellaneous-purchase-add.component';
import { MiscellaneousPurchaseEditComponent } from './pages/misc-purchase/miscellaneous-purchase-edit/miscellaneous-purchase-edit.component';
import { MiscPurchInvoiceFormComponent } from './pages/misc-purchase-invoice/misc-purch-invoice-form/misc-purch-invoice-form.component';
import { MiscPurchaseInvoiceComponent } from './pages/misc-purchase-invoice/misc-purchase-invoice-list/misc-purchase-invoice.component';
import { MiscSalesInvoiceFormComponent } from './pages/misc-sales-invoice/misc-sales-invoice-form/misc-sales-invoice-form.component';
import { MiscSalesInvoiceListComponent } from './pages/misc-sales-invoice/misc-sales-invoice-list/misc-sales-invoice-list.component';
import { MiscellaneousInvoiceAddComponent } from './pages/miscellaneous-invoice/miscellaneous-invoice-add/miscellaneous-invoice-add.component';
import { MiscellaneousInvoiceEditComponent } from './pages/miscellaneous-invoice/miscellaneous-invoice-edit/miscellaneous-invoice-edit.component';
import { MiscellaneousInvoiceComponent } from './pages/miscellaneous-invoice/miscellaneous-invoice-list/miscellaneous-invoice.component';
import { MiscellaneousSalesInvoiceFormComponent } from './pages/miscellaneous-sales-invoice/miscellaneous-sales-invoice-form/miscellaneous-sales-invoice-form.component';
import { MiscellaneousSalesInvoiceComponent } from './pages/miscellaneous-sales-invoice/miscellaneous-sales-invoice-list/miscellaneous-sales-invoice.component';
import { BoxProductionViewComponent } from './pages/production-jv/box-production-view/box-production-view.component';
import { BoxproductionJvAddComponent } from './pages/production-jv/boxproduction-jv-add/boxproduction-jv-add.component';
import { BoxproductionJvViewComponent } from './pages/production-jv/boxproduction-jv-view/boxproduction-jv-view.component';
import { MonthlyPlanComponent } from './pages/production-jv/monthly-plan/monthly-plan.component';
import { PackProductionViewComponent } from './pages/production-jv/pack-production-view/pack-production-view.component';
import { ProductionJvAddComponent } from './pages/production-jv/production-jv-add/production-jv-add.component';
import { ProductionJvListComponent } from './pages/production-jv/production-jv-list/production-jv-list.component';
import { ProductionJvViewComponent } from './pages/production-jv/production-jv-view/production-jv-view.component';
import { EditPromotionComponent } from './pages/promotion/edit-promotion/edit-promotion.component';
import { PromotionComponent } from './pages/promotion/promotion-add/promotion.component';
import { PromotionApproveComponent } from './pages/promotion/promotion-approve/promotion-approve.component';
import { PromotionEditComponent } from './pages/promotion/promotion-edit/promotion-edit.component';
import { PromotionLogComponent } from './pages/promotion/promotion-log/promotion-log.component';
import { PromotionPopupComponent } from './pages/promotion/promotion-popup/promotion-popup.component';
import { PromotionSchemaEditComponent } from './pages/promotion/promotion-schema-edit/promotion-schema-edit.component';
import { PromotionSchemaLogComponent } from './pages/promotion/promotion-schema-log/promotion-schema-log.component';
import { PromotionVerifyComponent } from './pages/promotion/promotion-verify/promotion-verify.component';
import { PromotionViewComponent } from './pages/promotion/promotion-view/promotion-view.component';
import { ViewPromotionWizardComponent } from './pages/promotion/view-promotion-wizard/view-promotion-wizard.component';
import { AddPurchaseInvoiceComponent } from './pages/purchase-invoice/add-purchase-invoice/add-purchase-invoice.component';
import { EditPurchaseInvoiceComponent } from './pages/purchase-invoice/edit-purchase-invoice/edit-purchase-invoice.component';
import { PurchaseInvoiceListComponent } from './pages/purchase-invoice/purchase-invoice-list/purchase-invoice-list.component';
import { PurchaseOrderApproveFormComponent } from './pages/purchase-order/purchase-order-approve-form/purchase-order-approve-form.component';
import { PurchaseOrderEditFormComponent } from './pages/purchase-order/purchase-order-edit-form/purchase-order-edit-form.component';
import { PurchaseOrderComponent } from './pages/purchase-order/purchase-order-list/purchase-order.component';
import { PurchaseOrderNewFormComponent } from './pages/purchase-order/purchase-order-new-form/purchase-order-new-form.component';
import { PurchaseOrderVerifyFormComponent } from './pages/purchase-order/purchase-order-verify-form/purchase-order-verify-form.component';
import { PurchaseOrderViewFormComponent } from './pages/purchase-order/purchase-order-view-form/purchase-order-view-form.component';
import { PurchaseReturnApproveFormComponent } from './pages/purchase-return/purchase-return-approve-form/purchase-return-approve-form.component';
import { PurchaseReturnDebitComponent } from './pages/purchase-return/purchase-return-debit/purchase-return-debit.component';
import { PurchaseReturnDebitFormComponent } from './pages/purchase-return/purchase-return-debit-form/purchase-return-debit-form.component';
import { PurchaseReturnEditFormComponent } from './pages/purchase-return/purchase-return-edit-form/purchase-return-edit-form.component';
import { PurchaseReturnNewFormComponent } from './pages/purchase-return/purchase-return-new-form/purchase-return-new-form.component';
import { PurchaseReturnVerifyFormComponent } from './pages/purchase-return/purchase-return-verify-form/purchase-return-verify-form.component';
import { PurchaseReturnViewFormComponent } from './pages/purchase-return/purchase-return-view-form/purchase-return-view-form.component';
import { QuotationFormComponent } from './pages/quotation/quotation-form/quotation-form.component';
import { QuotationComponent } from './pages/quotation/quotation-list/quotation.component';
import { AddSalesInvoiceRetailComponent } from './pages/sales-invoice-retail/add-sales-invoice-retail/add-sales-invoice-retail.component';
import { SalesInvoiceRetailComponent } from './pages/sales-invoice-retail/sales-invoice-retail-list/sales-invoice-retail.component';
import { SalesOrderFormComponent } from './pages/sales-order/sales-order-form/sales-order-form.component';
import { SalesOrderComponent } from './pages/sales-order/sales-order-list/sales-order.component';
import { SalesOrderFinanceComponent } from './pages/sales-order-finance/sales-order-finance-list/sales-order-finance.component';
import { SalesOrderFinancePopupFormComponent } from './pages/sales-order-finance/sales-order-finance-popup-form/sales-order-finance-popup-form.component';
import { SaleReturnComponent } from './pages/sales-return/sale-return/sale-return.component';
import { SaleReturnFormComponent } from './pages/sales-return/sale-return-form/sale-return-form.component';
import { TransferInApproveFormComponent } from './pages/transfer-in/transfer-in-approve-form/transfer-in-approve-form.component';
import { TransferInEditFormComponent } from './pages/transfer-in/transfer-in-edit-form/transfer-in-edit-form.component';
import { TransferInComponent } from './pages/transfer-in/transfer-in-list/transfer-in.component';
import { TransferInNewFormComponent } from './pages/transfer-in/transfer-in-new-form/transfer-in-new-form.component';
import { TransferInVerifyFormComponent } from './pages/transfer-in/transfer-in-verify-form/transfer-in-verify-form.component';
import { TransferInViewComponent } from './pages/transfer-in/transfer-in-view/transfer-in-view.component';
import { TransferInViewFormComponent } from './pages/transfer-in/transfer-in-view-form/transfer-in-view-form.component';
import { TransferOutApproveFormComponent } from './pages/transfer-out/transfer-out-approve-form/transfer-out-approve-form.component';
import { TransferOutEditFormComponent } from './pages/transfer-out/transfer-out-edit-form/transfer-out-edit-form.component';
import { TransferOutComponent } from './pages/transfer-out/transfer-out-list/transfer-out.component';
import { TransferOutNewFormComponent } from './pages/transfer-out/transfer-out-new-form/transfer-out-new-form.component';
import { TransferOutVerifyFormComponent } from './pages/transfer-out/transfer-out-verify-form/transfer-out-verify-form.component';
import { TransferOutViewComponent } from './pages/transfer-out/transfer-out-view/transfer-out-view.component';
import { TransferOutViewFormComponent } from './pages/transfer-out/transfer-out-view-form/transfer-out-view-form.component';

@NgModule({
  declarations: [
    ArticleProductionViewComponent,
    ArticleproductionJvListComponent,
    ArticleproductionJvViewComponent,
    BarcodePrintComponent,
    ItemStorePriceApproveComponent,
    ItemStorePriceVerifyApproveComponent,
    ItemStorePriceViewComponent,
    ItemStorePricesComponent,
    ItemStorePricesEditComponent,
    ItemStorePricesLogComponent,
    PriceVerifyApproveComponent,
    DeliveryNoteFormComponent,
    DeliveryNoteComponent,
    DeliveryNoteFinanceComponent,
    DeliveryNoteFormFinanceComponent,
    DeliveryReturnAddComponent,
    DeliveryReturnEditComponent,
    DeliveryReturnComponent,
    GrnComponent,
    GrnApproveFormComponent,
    GrnEditFormComponent,
    GrnNewFormComponent,
    GrnVerifyFormComponent,
    GrnViewFormComponent,
    InterStoreTransferListComponent,
    AddInvoiceComponent,
    AddInvoiceRetailComponent,
    EditInvoiceComponent,
    InvoiceListComponent,
    InvoicePdfComponent,
    InvoicePdfViewComponent,
    InvoiceRetailComponent,
    ViewInvoiceComponent,
    InvoiceDeliveryFormComponent,
    InvoiceDeliveryComponent,
    EditInvoiceTrOutComponent,
    InvoiceTrOutAddComponent,
    InvoiceTrOutComponent,
    ViewInvoiceTrOutComponent,
    EditItemStorePropertyComponent,
    ItemStorePropertiesComponent,
    ItemStorePropertiesEditComponent,
    ItemStorePropertiesLogComponent,
    MiscellaneousPurchaseComponent,
    MiscellaneousPurchaseAddComponent,
    MiscellaneousPurchaseEditComponent,
    MiscPurchInvoiceFormComponent,
    MiscPurchaseInvoiceComponent,
    MiscSalesInvoiceFormComponent,
    MiscSalesInvoiceListComponent,
    MiscellaneousInvoiceAddComponent,
    MiscellaneousInvoiceEditComponent,
    MiscellaneousInvoiceComponent,
    MiscellaneousSalesInvoiceFormComponent,
    MiscellaneousSalesInvoiceComponent,
    BoxProductionViewComponent,
    BoxproductionJvAddComponent,
    BoxproductionJvViewComponent,
    MonthlyPlanComponent,
    PackProductionViewComponent,
    ProductionJvAddComponent,
    ProductionJvListComponent,
    ProductionJvViewComponent,
    EditPromotionComponent,
    PromotionComponent,
    PromotionApproveComponent,
    PromotionEditComponent,
    PromotionLogComponent,
    PromotionPopupComponent,
    PromotionSchemaEditComponent,
    PromotionSchemaLogComponent,
    PromotionVerifyComponent,
    PromotionViewComponent,
    ViewPromotionWizardComponent,
    AddPurchaseInvoiceComponent,
    EditPurchaseInvoiceComponent,
    PurchaseInvoiceListComponent,
    PurchaseOrderApproveFormComponent,
    PurchaseOrderEditFormComponent,
    PurchaseOrderComponent,
    PurchaseOrderNewFormComponent,
    PurchaseOrderVerifyFormComponent,
    PurchaseOrderViewFormComponent,
    PurchaseReturnApproveFormComponent,
    PurchaseReturnDebitComponent,
    PurchaseReturnDebitFormComponent,
    PurchaseReturnEditFormComponent,
    PurchaseReturnNewFormComponent,
    PurchaseReturnVerifyFormComponent,
    PurchaseReturnViewFormComponent,
    QuotationFormComponent,
    QuotationComponent,
    AddSalesInvoiceRetailComponent,
    SalesInvoiceRetailComponent,
    SalesOrderFormComponent,
    SalesOrderComponent,
    SalesOrderFinanceComponent,
    SalesOrderFinancePopupFormComponent,
    SaleReturnComponent,
    SaleReturnFormComponent,
    TransferInApproveFormComponent,
    TransferInEditFormComponent,
    TransferInComponent,
    TransferInNewFormComponent,
    TransferInVerifyFormComponent,
    TransferInViewComponent,
    TransferInViewFormComponent,
    TransferOutApproveFormComponent,
    TransferOutEditFormComponent,
    TransferOutComponent,
    TransferOutNewFormComponent,
    TransferOutVerifyFormComponent,
    TransferOutViewComponent,
    TransferOutViewFormComponent,
  ],
  exports: [
    ArticleProductionViewComponent,
    ArticleproductionJvListComponent,
    ArticleproductionJvViewComponent,
    BarcodePrintComponent,
    ItemStorePriceApproveComponent,
    ItemStorePriceVerifyApproveComponent,
    ItemStorePriceViewComponent,
    ItemStorePricesComponent,
    ItemStorePricesEditComponent,
    ItemStorePricesLogComponent,
    PriceVerifyApproveComponent,
    DeliveryNoteFormComponent,
    DeliveryNoteComponent,
    DeliveryNoteFinanceComponent,
    DeliveryNoteFormFinanceComponent,
    DeliveryReturnAddComponent,
    DeliveryReturnEditComponent,
    DeliveryReturnComponent,
    GrnComponent,
    GrnApproveFormComponent,
    GrnEditFormComponent,
    GrnNewFormComponent,
    GrnVerifyFormComponent,
    GrnViewFormComponent,
    InterStoreTransferListComponent,
    AddInvoiceComponent,
    AddInvoiceRetailComponent,
    EditInvoiceComponent,
    InvoiceListComponent,
    InvoicePdfComponent,
    InvoicePdfViewComponent,
    InvoiceRetailComponent,
    ViewInvoiceComponent,
    InvoiceDeliveryFormComponent,
    InvoiceDeliveryComponent,
    EditInvoiceTrOutComponent,
    InvoiceTrOutAddComponent,
    InvoiceTrOutComponent,
    ViewInvoiceTrOutComponent,
    EditItemStorePropertyComponent,
    ItemStorePropertiesComponent,
    ItemStorePropertiesEditComponent,
    ItemStorePropertiesLogComponent,
    MiscellaneousPurchaseComponent,
    MiscellaneousPurchaseAddComponent,
    MiscellaneousPurchaseEditComponent,
    MiscPurchInvoiceFormComponent,
    MiscPurchaseInvoiceComponent,
    MiscSalesInvoiceFormComponent,
    MiscSalesInvoiceListComponent,
    MiscellaneousInvoiceAddComponent,
    MiscellaneousInvoiceEditComponent,
    MiscellaneousInvoiceComponent,
    MiscellaneousSalesInvoiceFormComponent,
    MiscellaneousSalesInvoiceComponent,
    BoxProductionViewComponent,
    BoxproductionJvAddComponent,
    BoxproductionJvViewComponent,
    MonthlyPlanComponent,
    PackProductionViewComponent,
    ProductionJvAddComponent,
    ProductionJvListComponent,
    ProductionJvViewComponent,
    EditPromotionComponent,
    PromotionComponent,
    PromotionApproveComponent,
    PromotionEditComponent,
    PromotionLogComponent,
    PromotionPopupComponent,
    PromotionSchemaEditComponent,
    PromotionSchemaLogComponent,
    PromotionVerifyComponent,
    PromotionViewComponent,
    ViewPromotionWizardComponent,
    AddPurchaseInvoiceComponent,
    EditPurchaseInvoiceComponent,
    PurchaseInvoiceListComponent,
    PurchaseOrderApproveFormComponent,
    PurchaseOrderEditFormComponent,
    PurchaseOrderComponent,
    PurchaseOrderNewFormComponent,
    PurchaseOrderVerifyFormComponent,
    PurchaseOrderViewFormComponent,
    PurchaseReturnApproveFormComponent,
    PurchaseReturnDebitComponent,
    PurchaseReturnDebitFormComponent,
    PurchaseReturnEditFormComponent,
    PurchaseReturnNewFormComponent,
    PurchaseReturnVerifyFormComponent,
    PurchaseReturnViewFormComponent,
    QuotationFormComponent,
    QuotationComponent,
    AddSalesInvoiceRetailComponent,
    SalesInvoiceRetailComponent,
    SalesOrderFormComponent,
    SalesOrderComponent,
    SalesOrderFinanceComponent,
    SalesOrderFinancePopupFormComponent,
    SaleReturnComponent,
    SaleReturnFormComponent,
    TransferInApproveFormComponent,
    TransferInEditFormComponent,
    TransferInComponent,
    TransferInNewFormComponent,
    TransferInVerifyFormComponent,
    TransferInViewComponent,
    TransferInViewFormComponent,
    TransferOutApproveFormComponent,
    TransferOutEditFormComponent,
    TransferOutComponent,
    TransferOutNewFormComponent,
    TransferOutVerifyFormComponent,
    TransferOutViewComponent,
    TransferOutViewFormComponent,
  ],
  imports: [
    CommonModule,
    OperationsRoutingModule,
    AccountsModule,
    DxDataGridModule,
    DxButtonModule,
    FormPopupModule,
    DxPopupModule,
    DxTextBoxModule,
    DxFormModule,
    DxCheckBoxModule,
    ReactiveFormsModule,
    DxValidatorModule,
    DxValidationGroupModule,
    DxTabPanelModule,
    DxSelectBoxModule,
    DxTreeListModule,
    DxLoadPanelModule,
    DxLoadIndicatorModule,
    DxNumberBoxModule,
    DxTagBoxModule,
    DxDateBoxModule,
    CustomDatePopupModule,
    DxTextAreaModule,
    FormTextboxModule,
    DxRadioGroupModule,
    DxFileUploaderModule,
    DxoItemModule,
    DxoFormItemModule,
    DxoLookupModule,
    DxProgressBarModule,
    DxDropDownBoxModule,
    DxToolbarModule,
    DxiItemModule,
    DxTabsModule,
    DxiGroupModule,
    FormsModule,
    DxoSummaryModule,
    DxTemplateModule,
    DxToastModule,
    DxSwitchModule,
    DxDraggableModule,
    DxSortableModule,
    DevexpressReportingModule,
    DxReportViewerModule,
    DxDateRangeBoxModule,
    DxBoxModule,
    DxListModule,
    HttpClientModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class OperationsModule {}
