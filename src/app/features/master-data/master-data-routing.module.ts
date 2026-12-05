import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { ArticleBrandComponent } from './pages/article-brand/article-brand-list/article-brand.component';
import { CategoryComponent } from './pages/article-category/category/category.component';
import { ArticleColorComponent } from './pages/article-color/article-color-list/article-color.component';
import { ArticleTypeComponent } from './pages/article-type/article-type-list/article-type.component';
import { ArticleListComponent } from './pages/article/article-list/article-list.component';
import { ClinicianMasterComponent } from './pages/clinician-master/clinician-master-list/clinician-master.component';
import { CompanyMasterComponent } from './pages/company-master/company-master-list/company-master.component';
import { CountryListComponent } from './pages/country/country-list/country-list.component';
import { CPTMasterComponent } from './pages/cpt-master/cpt-master-list/cpt-master.component';
import { CurrencyListComponent } from './pages/currency/currency-list/currency-list.component';
import { CustomerFinListComponent } from './pages/customer-finance/customer-finance-list/customer-fin-list.component';
import { CustomerListComponent } from './pages/customer/customer-list/customer-list.component';
import { DealerComponent } from './pages/dealer/dealer-list/dealer.component';
import { DeliveryAddressComponent } from './pages/delivery-address/delivery-address-list/delivery-address.component';
import { DeliveryTermsListComponent } from './pages/delivery-terms/delivery-terms-list/delivery-terms-list.component';
import { DenialListComponent } from './pages/denial/denial-list/denial-list.component';
import { DepartmentGroupComponent } from './pages/department-group/department-group-list/department-group.component';
import { DepartmentMeComponent } from './pages/department-me/department-me-list/department-me.component';
import { DepartmentComponent } from './pages/department/department-list/department.component';
import { DistrictComponent } from './pages/district/district-list/district.component';
import { EosPaymentListComponent } from './pages/eos-payment/eos-payment-list/eos-payment-list.component';
import { GstClassListComponent } from './pages/gst-class/gst-class-list/gst-class-list.component';
import { ImportItemsTemplateComponent } from './pages/import-items-template/import-items-template-list/import-items-template.component';
import { ImportItemsComponent } from './pages/import-items/import-items-list/import-items.component';
import { ItemBrandListComponent } from './pages/item-brand/item-brand-list/item-brand-list.component';
import { ItemCategoryListComponent } from './pages/item-category/item-category-list/item-category-list.component';
import { DepartmentListComponent } from './pages/item-department/item-department-list/department-list.component';
import { ItemProperty1ListComponent } from './pages/item-property1/item-property1-list/item-property1-list.component';
import { ItemProperty2ListComponent } from './pages/item-property2/item-property2-list/item-property2-list.component';
import { ItemProperty3Component } from './pages/item-property3/item-property3-list/item-property3.component';
import { ItemProperty4ListComponent } from './pages/item-property4/item-property4-list/item-property4-list.component';
import { ItemProperty5ListComponent } from './pages/item-property5/item-property5-list/item-property5-list.component';
import { SubcategoryListComponent } from './pages/item-sub-category/item-sub-category-list/subcategory-list.component';
import { ItemsListComponent } from './pages/items/items-list/items-list.component';
import { LandedCostListComponent } from './pages/landed-cost/landed-cost-list/landed-cost-list.component';
import { PackingComponent } from './pages/packing/packing-list/packing.component';
import { PaymentTermsListComponent } from './pages/payment-terms/payment-terms-list/payment-terms-list.component';
import { ReasonsListComponent } from './pages/reasons/reasons-list/reasons-list.component';
import { StateListComponent } from './pages/state/state-list/state-list.component';
import { StoresListComponent } from './pages/stores/stores-list/stores-list.component';
import { SubDepartmentComponent } from './pages/sub-department/sub-department-list/sub-department.component';
import { SupplierFinListComponent } from './pages/supplier-finance/supplier-finance-list/supplier-fin-list.component';
import { SupplierListComponent } from './pages/supplier/supplier-list/supplier-list.component';
import { TendersListComponent } from './pages/tenders/tenders-list/tenders-list.component';
import { UomListComponent } from './pages/uom/uom-list/uom-list.component';
import { UserRoleComponent } from './pages/user-role/user-role-list/user-role.component';
import { UserComponent } from './pages/user/user-list/user.component';
import { UploadPackingImageComponent } from './pages/upload-packing-image/upload-packing-image.component';
import { ZoneComponent } from './pages/zone/zone/zone.component';
import { VatClassFinanceComponent } from './pages/vat-class-finance/vat-class-finance-list/vat-class-finance.component';

const routes: Routes = [
  {
    path: 'article-color',
    component: ArticleColorComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'article-type',
    component: ArticleTypeComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'dealer',
    component: DealerComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'company',
    component: CompanyMasterComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'article-brand',
    component: ArticleBrandComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'customer-list',
    component: CustomerListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'customer--fin-list',
    component: CustomerFinListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'country',
    component: CountryListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'article',
    component: ArticleListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'user-role',
    component: UserRoleComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'user',
    component: UserComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'items',
    component: ItemsListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'packing',
    component: PackingComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'category',
    component: CategoryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'supplier',
    component: SupplierListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-category',
    component: ItemCategoryListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-brand',
    component: ItemBrandListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'department',
    component: DepartmentComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'department-finance',
    component: DepartmentMeComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-department',
    component: DepartmentListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sub-department',
    component: SubDepartmentComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'sub-category',
    component: SubcategoryListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'vat-class',
    component: GstClassListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'vat-class-finance',
    component: VatClassFinanceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-property-one',
    component: ItemProperty1ListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-property-two',
    component: ItemProperty2ListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-property-three',
    component: ItemProperty3Component,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-property-four',
    component: ItemProperty4ListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'item-property-five',
    component: ItemProperty5ListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'store',
    component: StoresListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'uom',
    component: UomListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'reason',
    component: ReasonsListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'delivery-address',
    component: DeliveryAddressComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'state',
    component: StateListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'import-items',
    component: ImportItemsComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'import-template',
    component: ImportItemsTemplateComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'eos-payment',
    component: EosPaymentListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'payment-terms',
    component: PaymentTermsListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'delivery-terms',
    component: DeliveryTermsListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'supplier-me',
    component: SupplierFinListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'currency',
    component: CurrencyListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'landed-costing',
    component: LandedCostListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'tenders',
    component: TendersListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'clinician',
    component: ClinicianMasterComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'cpt-master',
    component: CPTMasterComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'department-group',
    component: DepartmentGroupComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'denial',
    component: DenialListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'district',
    component: DistrictComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'zone',
    component: ZoneComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'view/upload-image',
    component: UploadPackingImageComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MasterDataRoutingModule {}
