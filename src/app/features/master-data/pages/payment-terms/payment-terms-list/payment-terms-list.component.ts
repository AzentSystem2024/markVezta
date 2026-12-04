import {
    ChangeDetectorRef, Component, NgZone, OnInit, ViewChild
} from '@angular/core';
import { Router } from '@angular/router';
import { DxDataGridComponent } from 'devextreme-angular/ui/data-grid';
import notify from 'devextreme/ui/notify';
import { PaymentTermsFormComponent } from 'src/app/features/master-data/pages/payment-terms/payment-terms-add-form/payment-terms-form.component';
import { DataService } from 'src/app/services';
import { ExportService } from 'src/app/services/export.service';

@Component({
  selector: 'app-payment-terms-list',
  templateUrl: './payment-terms-list.component.html',
  styleUrls: ['./payment-terms-list.component.scss'],
})
export class PaymentTermsListComponent implements OnInit {
  @ViewChild(PaymentTermsFormComponent)
  paymenttermsComponent!: PaymentTermsFormComponent;
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;
  payment_terms: any;
  isAddPaymentTermsPopupOpened = false;
  isEditPaymentTermsPopupOpened = false;
  showFilterRow = true;
  showHeaderFilter = true;
  isFilterRowVisible: boolean = false;
  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  selectedPaymentTerms: any;
  selectedId: any;
  selectedpaymenttermId: any;
  isFilterOpened = false;

  canAdd = false;
  canEdit = false;
  canView = false;
  canDelete = false;
  canApprove = false;
  canPrint = false;

  addButtonOptions = {
    type: 'default',
    stylingMode: 'contained',
    hint: 'Add new entry',
    onClick: () => {
      this.ngZone.run(() => this.addPaymentTerms());
    },
    elementAttr: { class: 'add-button' },

    template: () => {
      return `
      <div class="add-btn-content">
        <span class="iconify"
              data-icon="formkit:add"
              data-width="20"
              data-height="20"></span>
        <span class="add-text">New</span>
      </div>
    `;
    },
  };

  searchButtonOptions = {
    icon: 'search',
    hint: 'Show / Hide Filters',
    elementAttr: { class: 'toolbar-icon-btn' },
    onClick: () => this.toggleFilters(),
  };

  //=================================refresh=============================
  refreshButtonOptions = {
    icon: 'refresh',
    hint: 'Refresh',
    elementAttr: { class: 'toolbar-icon-btn' },
    onClick: () => this.refreshGrid(),
    text: '',
  };
  constructor(
    private dataservice: DataService,
    private exportService: ExportService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    private router: Router

  ) { }

  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
    this.cdr.detectChanges();
  };

  validateGridCode = (e: any): boolean => {
    const value = (e.value || '').trim().toLowerCase();

    if (!value || !this.payment_terms) return true;

    const currentId = e.data?.ID;

    return !this.payment_terms.some((item: any) => {
      const sameCode = item.CODE?.toLowerCase() === value;
      const isSameId = Number(item.ID) === Number(currentId);

      return sameCode && !isSameId;
    });
  };

  validateGridDescription = (e: any): boolean => {
    const value = (e.value || '').trim().toLowerCase();

    if (!value || !this.payment_terms) return true;

    const currentId = e.data?.ID;

    return !this.payment_terms.some((item: any) => {
      const sameCode = item.DESCRIPTION?.toLowerCase() === value;
      const isSameId = Number(item.ID) === Number(currentId);

      return sameCode && !isSameId;
    });
  };
  onExporting(event: any) {
    this.exportService.onExporting(event, 'Payment_terms-list');
  }
  addPaymentTerms() {
    this.isAddPaymentTermsPopupOpened = true;
  }

  refreshGrid() {
    this.showPaymentTerms();
  }
  toggleFilters() {
    this.isFilterOpened = !this.isFilterOpened;

    const grid = this.dataGrid?.instance; // Assuming you have @ViewChild('dataGrid') dataGrid: DxDataGridComponent;

    if (grid) {
      grid.option('filterRow.visible', this.isFilterOpened);
      grid.option('headerFilter.visible', this.isFilterOpened);
      grid.option('filterPanel.visible', this.isFilterOpened);
    }
  }

  showPaymentTerms() {
    this.dataservice.getPaymentTermsData().subscribe((response) => {
      this.payment_terms = response;
    });
  }
  onClickSavePaymentTerms() {
    const { CODE, DESCRIPTION } =
      this.paymenttermsComponent.getNewPaymentTerms();
    this.dataservice
      .postPaymentTermsData(CODE, DESCRIPTION)
      .subscribe((response) => {
        if (response) {
          this.isAddPaymentTermsPopupOpened = false;
          this.showPaymentTerms();
        }
      });
  }

  //     },
  //     },
  onRowRemoving(event: any) {
    const id = event.data.ID;
    this.dataservice.removePaymentTerms(id).subscribe(() => {
      try {
        // Your delete logic here
        notify(
          {
            message: 'Delete operation successful',
            position: { at: 'top right', my: 'top right' },
          },
          'success',
        );
        this.dataGrid.instance.refresh();
        this.showPaymentTerms();
      } catch (error) {
        notify(
          {
            message: 'Delete operation failed',
            position: { at: 'top right', my: 'top right' },
          },
          'error',
        );
      }
    });
  }
  onRowUpdating(event: any) {

    const oldData = event.oldData;
    const newData = event.newData;

    const combinedData = { ...oldData, ...newData };

    const id = combinedData.ID;
    const code = combinedData.CODE;
    const description = combinedData.DESCRIPTION;

    this.dataservice
      .updatePaymentTerms(id, code, description)
      .subscribe((data: any) => {

        if (data) {
          notify(
            {
              message: 'Payments Terms Updated Successfully',
              position: { at: 'top center', my: 'top center' },
            },
            'success',
            2000
          );
          this.showPaymentTerms();
        } else {
          notify('Your Data Not Saved', 'error', 2000);
        }

        event.component.cancelEditData(); // ✅ CLOSE POPUP

        this.dataGrid.instance.refresh();
      });

    event.cancel = true; // keep this
  }
  ngOnInit(): void {

    const currentUrl = this.router.url;
    const menuResponse = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );

    const menuGroups = menuResponse.MenuGroups || [];
    const packingRights = menuGroups
      .flatMap((group: any) => group.Menus)
      .find((menu: any) => menu.Path === currentUrl);

    if (packingRights) {
      this.canAdd = packingRights.CanAdd;
      this.canEdit = packingRights.CanEdit;
      this.canDelete = packingRights.CanDelete;
      this.canPrint = packingRights.CanPrint;
      this.canView = packingRights.canView;
      this.canApprove = packingRights.CanApprove;
    }

    this.showPaymentTerms();
  }

  handleClose() {
    this.isAddPaymentTermsPopupOpened = false;
    this.isEditPaymentTermsPopupOpened = false;
    this.showPaymentTerms();
  }

}
