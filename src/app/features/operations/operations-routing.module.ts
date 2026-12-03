import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { PackProductionViewComponent } from './pages/production-jv/pack-production-view/pack-production-view.component';
import { TransferOutViewComponent } from './pages/transfer-out/transfer-out-view/transfer-out-view.component';
import { PurchaseInvoiceListComponent } from './pages/purchase-invoice/purchase-invoice-list/purchase-invoice-list.component';
import { PurchaseOrderComponent } from './pages/purchase-order/purchase-order-list/purchase-order.component';
import { InvoiceListComponent } from './pages/invoice/invoice-list/invoice-list.component';
import { InvoiceTrOutComponent } from './pages/invoice-tr-out/invoice-tr-out-list/invoice-tr-out.component';
import { MonthlyPlanComponent } from './pages/production-jv/monthly-plan/monthly-plan.component';
import { TransferInViewComponent } from './pages/transfer-in/transfer-in-view/transfer-in-view.component';
import { BoxProductionViewComponent } from './pages/production-jv/box-production-view/box-production-view.component';
import { ArticleProductionViewComponent } from './pages/article-production-jv/article-production-view/article-production-view.component';
import { GrnComponent } from './pages/grn/grn/grn.component';
import { DeliveryNoteComponent } from './pages/delivery-note/delivery-note-list/delivery-note.component';
import { DeliveryNoteFinanceComponent } from './pages/delivery-note-finance/delivery-note-finance-list/delivery-note-finance.component';
import { QuotationComponent } from './pages/quotation/quotation-list/quotation.component';
import { SalesOrderComponent } from './pages/sales-order/sales-order-list/sales-order.component';
import { InvoiceDeliveryComponent } from './pages/invoice-delivery/invoice-delivery-list/invoice-delivery.component';
import { ItemStorePricesLogComponent } from './pages/change-price/item-store-prices-log/item-store-prices-log.component';
import { ItemStorePricesComponent } from './pages/change-price/item-store-prices/item-store-prices.component';
import { ItemStorePricesEditComponent } from './pages/change-price/item-store-prices-edit/item-store-prices-edit.component';
import { ItemStorePriceVerifyApproveComponent } from './pages/change-price/item-store-price-verify-approve/item-store-price-verify-approve.component';
import { ItemStorePriceViewComponent } from './pages/change-price/item-store-price-view/item-store-price-view.component';
import { DeliveryReturnComponent } from './pages/delivery-return/delivery-return-list/delivery-return.component';
import { SalesOrderFinanceComponent } from './pages/sales-order-finance/sales-order-finance-list/sales-order-finance.component';
import { InvoicePdfViewComponent } from './pages/invoice/invoice-pdf-view/invoice-pdf-view.component';
import { PurchaseReturnDebitComponent } from './pages/purchase-return/purchase-return-debit/purchase-return-debit.component';
import { ProductionJvListComponent } from './pages/production-jv/production-jv-list/production-jv-list.component';
import { ArticleproductionJvListComponent } from './pages/article-production-jv/articleproduction-jv-list/articleproduction-jv-list.component';
import { SaleReturnComponent } from './pages/sales-return/sale-return/sale-return.component';
import { MiscellaneousInvoiceComponent } from './pages/miscellaneous-invoice/miscellaneous-invoice-list/miscellaneous-invoice.component';
import { MiscellaneousPurchaseComponent } from './pages/misc-purchase/miscellaneous-purchase/miscellaneous-purchase.component';
import { MiscSalesInvoiceListComponent } from './pages/misc-sales-invoice/misc-sales-invoice-list/misc-sales-invoice-list.component';
import { PromotionLogComponent } from './pages/promotion/promotion-log/promotion-log.component';
import { PromotionComponent } from './pages/promotion/promotion-add/promotion.component';
import { PromotionEditComponent } from './pages/promotion/promotion-edit/promotion-edit.component';
import { PromotionViewComponent } from './pages/promotion/promotion-view/promotion-view.component';
import { PromotionApproveComponent } from './pages/promotion/promotion-approve/promotion-approve.component';
import { PromotionSchemaLogComponent } from './pages/promotion/promotion-schema-log/promotion-schema-log.component';
import { ItemStorePropertiesLogComponent } from './pages/item-store-properties/item-store-properties-log/item-store-properties-log.component';
import { ItemStorePropertiesComponent } from './pages/item-store-properties/item-store-properties-add/item-store-properties.component';
import { InvoiceRetailComponent } from './pages/invoice/invoice-retail/invoice-retail.component';
import { ItemStorePropertiesEditComponent } from './pages/item-store-properties/item-store-properties-edit/item-store-properties-edit.component';
import { MiscPurchaseInvoiceComponent } from './pages/misc-purchase-invoice/misc-purchase-invoice-list/misc-purchase-invoice.component';
import { MiscellaneousSalesInvoiceComponent } from './pages/miscellaneous-sales-invoice/miscellaneous-sales-invoice-list/miscellaneous-sales-invoice.component';
import { SalesInvoiceRetailComponent } from './pages/sales-invoice-retail/sales-invoice-retail-list/sales-invoice-retail.component';
import { ItemStorePriceApproveComponent } from './pages/change-price/item-store-price-approve/item-store-price-approve.component';
import { BarcodePrintComponent } from './pages/barcode-print/barcode-print.component';

const routes: Routes = [
  {
    path: 'pack-production-view',
    component: PackProductionViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'transfer-out-view',
    component: TransferOutViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'purchase-invoice',
    component: PurchaseInvoiceListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'purchase-order',
    component: PurchaseOrderComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'invoice',
    component: InvoiceListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'invoice-tr-out',
    component: InvoiceTrOutComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Monthly-Plan',
    component: MonthlyPlanComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Transfer-in-view',
    component: TransferInViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Box-production-view',
    component: BoxProductionViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'article-production-view',
    component: ArticleProductionViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'grn',
    component: GrnComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'delivery-note',
    component: DeliveryNoteComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'delivery-note-finance',
    component: DeliveryNoteFinanceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'quotation',
    component: QuotationComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sales-order',
    component: SalesOrderComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sales-Invoice',
    component: InvoiceDeliveryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'change-price',
    component: ItemStorePricesLogComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'change-price-add',
    component: ItemStorePricesComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'change-price-edit',
    component: ItemStorePricesEditComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-store-prices-verify',
    component: ItemStorePriceVerifyApproveComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'change-price-view',
    component: ItemStorePriceViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'delivery-return',
    component: DeliveryReturnComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sales-order-finance',
    component: SalesOrderFinanceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'invoice-pdf',
    component: InvoicePdfViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'purchase-return-debit',
    component: PurchaseReturnDebitComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'production-jv-list',
    component: ProductionJvListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'article-production-jv-list',
    component: ArticleproductionJvListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sale-return',
    component: SaleReturnComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'miscellaneous-invoice',
    component: MiscellaneousInvoiceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'misc-purchase',
    component: MiscellaneousPurchaseComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'misc-sales-invoice',
    component: MiscSalesInvoiceListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'promotions',
    component: PromotionLogComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'promotion-add',
    component: PromotionComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'promotion-edit',
    component: PromotionEditComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'promotion-view',
    component: PromotionViewComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'promotion-verify',
    component: PromotionApproveComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'promotion-schema',
    component: PromotionSchemaLogComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-change-property',
    component: ItemStorePropertiesLogComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-change-property-add',
    component: ItemStorePropertiesComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'invoice-retail',
    component: InvoiceRetailComponent,
  },
  {
    path: 'item-change-property-Edit',
    component: ItemStorePropertiesEditComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'misc-purchase-invoice',
    component: MiscPurchaseInvoiceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'miscellaneous-sales-invoice',
    component: MiscellaneousSalesInvoiceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sales-invoice-retail',
    component: SalesInvoiceRetailComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-store-price-approve',
    component: ItemStorePriceApproveComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'barcode',
    component: BarcodePrintComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OperationsRoutingModule {}
