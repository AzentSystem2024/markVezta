import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
    DxBoxModule, DxButtonModule, DxCheckBoxModule, DxDataGridModule, DxDateBoxModule, DxDropDownBoxModule, DxDropDownButtonModule, DxFileUploaderModule, DxFormModule, DxListModule, DxLoadIndicatorModule, DxLoadPanelModule, DxLookupModule, DxNumberBoxModule, DxPopupModule, DxProgressBarModule, DxRadioGroupModule, DxSelectBoxModule, DxTabPanelModule,
    DxTabsModule, DxTagBoxModule, DxTemplateModule, DxTextAreaModule, DxTextBoxModule, DxToolbarModule, DxTooltipModule, DxTreeListModule, DxTreeViewModule, DxValidationGroupModule, DxValidatorModule
} from 'devextreme-angular';
import {
    DxiButtonModule, DxiGroupModule, DxiItemModule, DxiValidationRuleModule, DxoFormItemModule, DxoItemModule, DxoLookupModule, DxoPageSizeModule, DxoRowDraggingModule, DxoSummaryModule
} from 'devextreme-angular/ui/nested';
import {
    FormPhotoUploaderModule, FormPopupModule,
    FormTextboxModule
} from 'src/app/components';
import { CustomDatePopupModule } from 'src/app/components/utils/custom-date-popup/custom-date-popup.component';
import { TooltipCellModule } from 'src/app/components/utils/tooltip-cell/tooltip-cell.component';
import { MasterDataRoutingModule } from './master-data-routing.module';
import { AdvanceTypesComponent } from './pages/advance-types/advance-types-list/advance-types.component';
import { ArticleBrandComponent } from './pages/article-brand/article-brand-list/article-brand.component';
import { CategoryComponent } from './pages/article-category/category/category.component';
import { ArticleColorComponent } from './pages/article-color/article-color-list/article-color.component';
import { ArticleTypeComponent } from './pages/article-type/article-type-list/article-type.component';
import { ArticleAddComponent } from './pages/article/article-add-form/article-add.component';
import { ArticleEditComponent } from './pages/article/article-edit-form/article-edit.component';
import { ArticleListComponent } from './pages/article/article-list/article-list.component';
import { CategoryListComponent } from './pages/category/category-list/category-list.component';
import { ClinicianNewFormComponent } from './pages/clinician-master/clinician-master-add-form/clinician-new-form.component';
import { ClinicianEditFormComponent } from './pages/clinician-master/clinician-master-edit-form/clinician-edit-form.component';
import { ClinicianMasterComponent } from './pages/clinician-master/clinician-master-list/clinician-master.component';
import { CompanyMasterComponent } from './pages/company-master/company-master-list/company-master.component';
import { UploadPackingImageComponent } from './pages/upload-packing-image/upload-packing-image.component';
import { ZoneAddComponent } from './pages/zone/zone-add/zone-add.component';
import { ZoneEditComponent } from './pages/zone/zone-edit/zone-edit.component';
import { ZoneComponent } from './pages/zone/zone/zone.component';
import { CountryFormComponent } from './pages/country/country-add-form/country-form.component';
import { CountryListComponent } from './pages/country/country-list/country-list.component';
import { CptMasterNewFormComponent } from './pages/cpt-master/cpt-master-add-form/cpt-master-new-form.component';
import { CptMasterEditFormComponent } from './pages/cpt-master/cpt-master-edit-form/cpt-master-edit-form.component';
import { CPTMasterComponent } from './pages/cpt-master/cpt-master-list/cpt-master.component';
import { CurrencyFormComponent } from './pages/currency/currency-add-form/currency-form.component';
import { CurrencyListComponent } from './pages/currency/currency-list/currency-list.component';
import { CustomerFinFormComponent } from './pages/customer-finance/customer-finance-add-form/customer-fin-form.component';
import { CustomerFinEditFormComponent } from './pages/customer-finance/customer-finance-edit-form/customer-fin-edit-form.component';
import { CustomerFinListComponent } from './pages/customer-finance/customer-finance-list/customer-fin-list.component';
import { CustomerFormComponent } from './pages/customer/customer-add-form/customer-form.component';
import { CustomerEditFormComponent } from './pages/customer/customer-edit-form/customer-edit-form.component';
import { CustomerListComponent } from './pages/customer/customer-list/customer-list.component';
import { DealerComponent } from './pages/dealer/dealer-list/dealer.component';
import { DeliveryAddressComponent } from './pages/delivery-address/delivery-address-list/delivery-address.component';
import { DeliveryTermsFormComponent } from './pages/delivery-terms/delivery-terms-add-form/delivery-terms-form.component';
import { DeliveryTermsListComponent } from './pages/delivery-terms/delivery-terms-list/delivery-terms-list.component';
import { DenialNewFormComponent } from './pages/denial/denial-add-form/denial-new-form.component';
import { DenialListComponent } from './pages/denial/denial-list/denial-list.component';
import { DepartmentGroupComponent } from './pages/department-group/department-group-list/department-group.component';
import { DepartmentMeAddFormComponent } from './pages/department-me/department-me-add-form/department-me-add-form.component';
import { DepartmentMeEditFormComponent } from './pages/department-me/department-me-edit-form/department-me-edit-form.component';
import { DepartmentMeComponent } from './pages/department-me/department-me-list/department-me.component';
import { DepartmentComponent } from './pages/department/department-list/department.component';
import { DesignationComponent } from './pages/designation/designation-list/designation.component';
import { DistrictFormComponent } from './pages/district/district-add-form/district-form.component';
import { DistrictComponent } from './pages/district/district-list/district.component';
import { EosPaymentListComponent } from './pages/eos-payment/eos-payment-list/eos-payment-list.component';
import { GstClassFormComponent } from './pages/gst-class/gst-class-add-form/gst-class-form.component';
import { GstClassEditComponent } from './pages/gst-class/gst-class-edit-form/gst-class-edit.component';
import { GstClassListComponent } from './pages/gst-class/gst-class-list/gst-class-list.component';
import { ImportItemTemplateFormComponent } from './pages/import-items-template/import-items-template-add-form/import-item-template-form.component';
import { ImportItemTemplateEditFormComponent } from './pages/import-items-template/import-items-template-edit-form/import-item-template-edit-form.component';
import { ImportItemsTemplateComponent } from './pages/import-items-template/import-items-template-list/import-items-template.component';
import { ImportItemsDialogComponent } from './pages/import-items/import-items-add-form/import-items-dialog.component';
import { ImportItemsComponent } from './pages/import-items/import-items-list/import-items.component';
import { ViewImportedItemsComponent } from './pages/import-items/import-items-view-form/view-imported-items.component';
import { ItemBrandListComponent } from './pages/item-brand/item-brand-list/item-brand-list.component';
import { ItmBrandFormComponent } from './pages/item-brand/itm-brand-form/itm-brand-form.component';
import { CategoryFormComponent } from './pages/item-category/item-category-add-form/category-form.component';
import { ItemcategoryEditComponent } from './pages/item-category/item-category-edit-form/itemcategory-edit.component';
import { ItemCategoryListComponent } from './pages/item-category/item-category-list/item-category-list.component';
import { DepartmentFormComponent } from './pages/item-department/item-department-add-form/department-form.component';
import { DepartmentEditComponent } from './pages/item-department/item-department-edit-form/department-edit.component';
import { DepartmentListComponent } from './pages/item-department/item-department-list/department-list.component';
import { PackingAddFormComponent } from './pages/item-packing/packing-add-form/packing-add-form.component';
import { PackingListComponent } from './pages/item-packing/packing-list/packing-list.component';
import { ItemProperty1FormComponent } from './pages/item-property1/item-property1-add-form/item-property1-form.component';
import { ItemProperty1EditComponent } from './pages/item-property1/item-property1-edit-form/item-property1-edit.component';
import { ItemProperty1ListComponent } from './pages/item-property1/item-property1-list/item-property1-list.component';
import { ItemProperty2FormComponent } from './pages/item-property2/item-property2-add-form/item-property2-form.component';
import { ItemProperty2EditComponent } from './pages/item-property2/item-property2-edit-form/item-property2-edit.component';
import { ItemProperty2ListComponent } from './pages/item-property2/item-property2-list/item-property2-list.component';
import { ItemProperty3FormComponent } from './pages/item-property3/item-property3-add-form/item-property3-form.component';
import { ItemProperty3EditComponent } from './pages/item-property3/item-property3-edit-form/item-property3-edit.component';
import { ItemProperty3Component } from './pages/item-property3/item-property3-list/item-property3.component';
import { ItemProperty4FormComponent } from './pages/item-property4/item-property4-add-form/item-property4-form.component';
import { ItemProperty4EditComponent } from './pages/item-property4/item-property4-edit-form/item-property4-edit.component';
import { ItemProperty4ListComponent } from './pages/item-property4/item-property4-list/item-property4-list.component';
import { ItemProperty5FormComponent } from './pages/item-property5/item-property5-add-form/item-property5-form.component';
import { ItemProperty5EditComponent } from './pages/item-property5/item-property5-edit-form/item-property5-edit.component';
import { ItemProperty5ListComponent } from './pages/item-property5/item-property5-list/item-property5-list.component';
import { SubcategoryFormComponent } from './pages/item-sub-category/item-sub-category-add-form/subcategory-form.component';
import { SubcategoryEditComponent } from './pages/item-sub-category/item-sub-category-edit-form/subcategory-edit.component';
import { SubcategoryListComponent } from './pages/item-sub-category/item-sub-category-list/subcategory-list.component';
import { ItemsFormComponent } from './pages/items/items-add-form/items-form.component';
import { ItemsEditFormComponent } from './pages/items/items-edit-form/items-edit-form.component';
import { ItemsListComponent } from './pages/items/items-list/items-list.component';
import { LandedCostFormComponent } from './pages/landed-cost/landed-cost-add-form/landed-cost-form.component';
import { LandedCostEditComponent } from './pages/landed-cost/landed-cost-edit/landed-cost-edit.component';
import { LandedCostListComponent } from './pages/landed-cost/landed-cost-list/landed-cost-list.component';
import { PackingAddComponent } from './pages/packing/packing-add-form/packing-add.component';
import { PackingEditComponent } from './pages/packing/packing-edit-form/packing-edit.component';
import { PackingComponent } from './pages/packing/packing-list/packing.component';
import { PayRevisionAddComponent } from './pages/pay-revision/pay-revision-add/pay-revision-add.component';
import { PayRevisionApproveComponent } from './pages/pay-revision/pay-revision-approve/pay-revision-approve.component';
import { PayRevisionEditComponent } from './pages/pay-revision/pay-revision-edit/pay-revision-edit.component';
import { PayRevisionComponent } from './pages/pay-revision/pay-revision-list/pay-revision.component';
import { PayRevisionVerifyComponent } from './pages/pay-revision/pay-revision-verify/pay-revision-verify.component';
import { PayRevisionViewComponent } from './pages/pay-revision/pay-revision-view/pay-revision-view.component';
import { PaymentTermsFormComponent } from './pages/payment-terms/payment-terms-add-form/payment-terms-form.component';
import { PaymentTermsListComponent } from './pages/payment-terms/payment-terms-list/payment-terms-list.component';
import { ReasonsFormComponent } from './pages/reasons/reasons-add-form/reasons-form.component';
import { ReasonEditComponent } from './pages/reasons/reasons-edit-form/reason-edit.component';
import { ReasonsListComponent } from './pages/reasons/reasons-list/reasons-list.component';
import { ViewSalaryAdvanceComponent } from './pages/salary-advance/view-salary-advance/view-salary-advance.component';
import { SalaryHeadsComponent } from './pages/salary-heads/salary-heads-list/salary-heads.component';
import { SalesmanFormComponent } from './pages/salesman/salesman-add-form/salesman-form.component';
import { SalesmanListComponent } from './pages/salesman/salesman-list/salesman-list.component';
import { StateFormComponent } from './pages/state/state-add-form/state-form.component';
import { StateEditComponent } from './pages/state/state-edit-form/state-edit.component';
import { StateListComponent } from './pages/state/state-list/state-list.component';
import { StoreItemsAddFormComponent } from './pages/store-items/store-items-add-form/store-items-add-form.component';
import { StoreItemsDetailsComponent } from './pages/store-items/store-items-details/store-items-details.component';
import { StoreItemsListComponent } from './pages/store-items/store-items-list/store-items-list.component';
import { StoreItemsComponent } from './pages/store-items/store-items/store-items.component';
import { StoresFormComponent } from './pages/stores/stores-add-form/stores-form.component';
import { StoresListComponent } from './pages/stores/stores-list/stores-list.component';
import { SubDepartmentAddFormComponent } from './pages/sub-department/sub-department-add-form/sub-department-add-form.component';
import { SubDepartmentEditFormComponent } from './pages/sub-department/sub-department-edit-form/sub-department-edit-form.component';
import { SubDepartmentComponent } from './pages/sub-department/sub-department-list/sub-department.component';
import { SupplierFinFormComponent } from './pages/supplier-finance/supplier-finance-add-form/supplier-fin-form.component';
import { SupplierFinEditComponent } from './pages/supplier-finance/supplier-finance-edit-form/supplier-fin-edit.component';
import { SupplierFinListComponent } from './pages/supplier-finance/supplier-finance-list/supplier-fin-list.component';
import { SupplierFormComponent } from './pages/supplier/supplier-add-form/supplier-form.component';
import { SupplierEditComponent } from './pages/supplier/supplier-edit-form/supplier-edit.component';
import { SupplierListComponent } from './pages/supplier/supplier-list/supplier-list.component';
import { TendersFormComponent } from './pages/tenders/tenders-add-form/tenders-form.component';
import { TendersListComponent } from './pages/tenders/tenders-list/tenders-list.component';
import { UomAddFormComponent } from './pages/uom/uom-add-form/uom-add-form.component';
import { UomEditComponent } from './pages/uom/uom-edit-form/uom-edit.component';
import { UomListComponent } from './pages/uom/uom-list/uom-list.component';
import { UserLevelsFormComponent } from './pages/user-levels/user-levels-add-form/user-levels-form.component';
import { UserLevelsEditFormComponent } from './pages/user-levels/user-levels-edit-form/user-levels-edit-form.component';
import { UserLevelsComponent } from './pages/user-levels/user-levels-list/user-levels.component';
import { UserLevelNewFormComponent } from './pages/user-role/user-role-add-form/user-level-new-form.component';
import { UserLevelEditFormComponent } from './pages/user-role/user-role-edit-form/user-level-edit-form.component';
import { UserRoleComponent } from './pages/user-role/user-role-list/user-role.component';
import { UserNewFormComponent } from './pages/user/user-add-form/user-new-form.component';
import { UserEditFormComponent } from './pages/user/user-edit-form/user-edit-form.component';
import { UserComponent } from './pages/user/user-list/user.component';
import { VatCalssFinanceFormComponent } from './pages/vat-class-finance/vat-class-finance-add-form/vat-calss-finance-form.component';
import { VatCalssFinanceEditComponent } from './pages/vat-class-finance/vat-class-finance-edit-form/vat-calss-finance-edit.component';
import { VatClassFinanceComponent } from './pages/vat-class-finance/vat-class-finance-list/vat-class-finance.component';

@NgModule({
  declarations: [
    AdvanceTypesComponent,
    ArticleAddComponent,
    ArticleEditComponent,
    ArticleListComponent,
    ArticleBrandComponent,
    CategoryComponent,
    ArticleColorComponent,
    ArticleTypeComponent,
    CategoryListComponent,
    ClinicianNewFormComponent,
    ClinicianEditFormComponent,
    ClinicianMasterComponent,
    CompanyMasterComponent,
    CountryFormComponent,
    CountryListComponent,
    CptMasterNewFormComponent,
    CptMasterEditFormComponent,
    CPTMasterComponent,
    CurrencyFormComponent,
    CurrencyListComponent,
    CustomerFormComponent,
    CustomerEditFormComponent,
    CustomerListComponent,
    CustomerFinFormComponent,
    CustomerFinEditFormComponent,
    CustomerFinListComponent,
    DealerComponent,
    DeliveryAddressComponent,
    DeliveryTermsFormComponent,
    DeliveryTermsListComponent,
    DenialNewFormComponent,
    DenialListComponent,
    DepartmentComponent,
    DepartmentGroupComponent,
    DepartmentMeAddFormComponent,
    DepartmentMeEditFormComponent,
    DepartmentMeComponent,
    DesignationComponent,
    DistrictFormComponent,
    DistrictComponent,
    EosPaymentListComponent,
    GstClassFormComponent,
    GstClassEditComponent,
    GstClassListComponent,
    ImportItemsDialogComponent,
    ImportItemsComponent,
    ViewImportedItemsComponent,
    ImportItemTemplateFormComponent,
    ImportItemTemplateEditFormComponent,
    ImportItemsTemplateComponent,
    ItemBrandListComponent,
    ItmBrandFormComponent,
    CategoryFormComponent,
    ItemcategoryEditComponent,
    ItemCategoryListComponent,
    DepartmentFormComponent,
    DepartmentEditComponent,
    DepartmentListComponent,
    PackingAddFormComponent,
    PackingListComponent,
    ItemProperty1FormComponent,
    ItemProperty1EditComponent,
    ItemProperty1ListComponent,
    ItemProperty2FormComponent,
    ItemProperty2EditComponent,
    ItemProperty2ListComponent,
    ItemProperty3FormComponent,
    ItemProperty3EditComponent,
    ItemProperty3Component,
    ItemProperty4FormComponent,
    ItemProperty4EditComponent,
    ItemProperty4ListComponent,
    ItemProperty5FormComponent,
    ItemProperty5EditComponent,
    ItemProperty5ListComponent,
    SubcategoryFormComponent,
    SubcategoryEditComponent,
    SubcategoryListComponent,
    ItemsFormComponent,
    ItemsEditFormComponent,
    ItemsListComponent,
    LandedCostFormComponent,
    LandedCostEditComponent,
    LandedCostListComponent,
    PackingAddComponent,
    PackingEditComponent,
    PackingComponent,
    PayRevisionAddComponent,
    PayRevisionApproveComponent,
    PayRevisionEditComponent,
    PayRevisionComponent,
    PayRevisionVerifyComponent,
    PayRevisionViewComponent,
    PaymentTermsFormComponent,
    PaymentTermsListComponent,
    ReasonsFormComponent,
    ReasonEditComponent,
    ReasonsListComponent,
    ViewSalaryAdvanceComponent,
    SalaryHeadsComponent,
    SalesmanFormComponent,
    SalesmanListComponent,
    StateFormComponent,
    StateEditComponent,
    StateListComponent,
    StoreItemsComponent,
    StoreItemsAddFormComponent,
    StoreItemsDetailsComponent,
    StoreItemsListComponent,
    StoresFormComponent,
    StoresListComponent,
    SubDepartmentAddFormComponent,
    SubDepartmentEditFormComponent,
    SubDepartmentComponent,
    SupplierFormComponent,
    SupplierEditComponent,
    SupplierListComponent,
    SupplierFinFormComponent,
    SupplierFinEditComponent,
    SupplierFinListComponent,
    TendersFormComponent,
    TendersListComponent,
    UomAddFormComponent,
    UomEditComponent,
    UomListComponent,
    UserNewFormComponent,
    UserEditFormComponent,
    UserComponent,
    UserLevelsFormComponent,
    UserLevelsEditFormComponent,
    UserLevelsComponent,
    UserLevelNewFormComponent,
    UserLevelEditFormComponent,
    UserRoleComponent,
    VatCalssFinanceFormComponent,
    VatCalssFinanceEditComponent,
    VatClassFinanceComponent,
    UploadPackingImageComponent,
    ZoneComponent,
    ZoneAddComponent,
    ZoneEditComponent,
  ],
  exports: [
    AdvanceTypesComponent,
    ArticleAddComponent,
    ArticleEditComponent,
    ArticleListComponent,
    ArticleBrandComponent,
    CategoryComponent,
    ArticleColorComponent,
    ArticleTypeComponent,
    CategoryListComponent,
    ClinicianNewFormComponent,
    ClinicianEditFormComponent,
    ClinicianMasterComponent,
    CompanyMasterComponent,
    CountryFormComponent,
    CountryListComponent,
    CptMasterNewFormComponent,
    CptMasterEditFormComponent,
    CPTMasterComponent,
    CurrencyFormComponent,
    CurrencyListComponent,
    CustomerFormComponent,
    CustomerEditFormComponent,
    CustomerListComponent,
    CustomerFinFormComponent,
    CustomerFinEditFormComponent,
    CustomerFinListComponent,
    DealerComponent,
    DeliveryAddressComponent,
    DeliveryTermsFormComponent,
    DeliveryTermsListComponent,
    DenialNewFormComponent,
    DenialListComponent,
    DepartmentComponent,
    DepartmentGroupComponent,
    DepartmentMeAddFormComponent,
    DepartmentMeEditFormComponent,
    DepartmentMeComponent,
    DesignationComponent,
    DistrictFormComponent,
    DistrictComponent,
    EosPaymentListComponent,
    GstClassFormComponent,
    GstClassEditComponent,
    GstClassListComponent,
    ImportItemsDialogComponent,
    ImportItemsComponent,
    ViewImportedItemsComponent,
    ImportItemTemplateFormComponent,
    ImportItemTemplateEditFormComponent,
    ImportItemsTemplateComponent,
    ItemBrandListComponent,
    ItmBrandFormComponent,
    CategoryFormComponent,
    ItemcategoryEditComponent,
    ItemCategoryListComponent,
    DepartmentFormComponent,
    DepartmentEditComponent,
    DepartmentListComponent,
    PackingAddFormComponent,
    PackingListComponent,
    ItemProperty1FormComponent,
    ItemProperty1EditComponent,
    ItemProperty1ListComponent,
    ItemProperty2FormComponent,
    ItemProperty2EditComponent,
    ItemProperty2ListComponent,
    ItemProperty3FormComponent,
    ItemProperty3EditComponent,
    ItemProperty3Component,
    ItemProperty4FormComponent,
    ItemProperty4EditComponent,
    ItemProperty4ListComponent,
    ItemProperty5FormComponent,
    ItemProperty5EditComponent,
    ItemProperty5ListComponent,
    SubcategoryFormComponent,
    SubcategoryEditComponent,
    SubcategoryListComponent,
    ItemsFormComponent,
    ItemsEditFormComponent,
    ItemsListComponent,
    LandedCostFormComponent,
    LandedCostEditComponent,
    LandedCostListComponent,
    PackingAddComponent,
    PackingEditComponent,
    PackingComponent,
    PayRevisionAddComponent,
    PayRevisionApproveComponent,
    PayRevisionEditComponent,
    PayRevisionComponent,
    PayRevisionVerifyComponent,
    PayRevisionViewComponent,
    PaymentTermsFormComponent,
    PaymentTermsListComponent,
    ReasonsFormComponent,
    ReasonEditComponent,
    ReasonsListComponent,
    ViewSalaryAdvanceComponent,
    SalaryHeadsComponent,
    SalesmanFormComponent,
    SalesmanListComponent,
    StateFormComponent,
    StateEditComponent,
    StateListComponent,
    StoreItemsComponent,
    StoreItemsAddFormComponent,
    StoreItemsDetailsComponent,
    StoreItemsListComponent,
    StoresFormComponent,
    StoresListComponent,
    SubDepartmentAddFormComponent,
    SubDepartmentEditFormComponent,
    SubDepartmentComponent,
    SupplierFormComponent,
    SupplierEditComponent,
    SupplierListComponent,
    SupplierFinFormComponent,
    SupplierFinEditComponent,
    SupplierFinListComponent,
    TendersFormComponent,
    TendersListComponent,
    UomAddFormComponent,
    UomEditComponent,
    UomListComponent,
    UserNewFormComponent,
    UserEditFormComponent,
    UserComponent,
    UserLevelsFormComponent,
    UserLevelsEditFormComponent,
    UserLevelsComponent,
    UserLevelNewFormComponent,
    UserLevelEditFormComponent,
    UserRoleComponent,
    VatCalssFinanceFormComponent,
    VatCalssFinanceEditComponent,
    VatClassFinanceComponent,
    UploadPackingImageComponent,
    ZoneComponent,
    ZoneAddComponent,
    ZoneEditComponent,
  ],
  imports: [
    CommonModule,
    MasterDataRoutingModule,
    DxDataGridModule,
    DxToolbarModule,
    DxButtonModule,
    FormPopupModule,
    DxPopupModule,
    DxFormModule,
    DxTextBoxModule,
    DxSelectBoxModule,
    DxCheckBoxModule,
    ReactiveFormsModule,
    DxTextAreaModule,
    DxDateBoxModule,
    FormTextboxModule,
    DxRadioGroupModule,
    DxFileUploaderModule,
    DxoItemModule,
    DxoFormItemModule,
    DxoLookupModule,
    DxValidatorModule,
    DxProgressBarModule,
    DxDropDownBoxModule,
    DxiItemModule,
    DxTabPanelModule,
    DxTabsModule,
    DxiGroupModule,
    FormsModule,
    DxNumberBoxModule,
    DxoSummaryModule,
    DxBoxModule,
    DxoPageSizeModule,
    DxTagBoxModule,
    DxValidationGroupModule,
    FormPhotoUploaderModule,
    DxDropDownButtonModule,
    DxLookupModule,
    DxTreeListModule,
    DxLoadPanelModule,
    DxLoadIndicatorModule,
    DxListModule,
    DxiValidationRuleModule,
    CustomDatePopupModule,
    TooltipCellModule,
    DxTooltipModule,
    DxiButtonModule,
    DxoRowDraggingModule,
    DxTemplateModule,
    DxTreeViewModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class MasterDataModule {}
