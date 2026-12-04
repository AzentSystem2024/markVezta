import {
    ChangeDetectorRef,
    Component,
    NgZone, OnInit, ViewChild
} from '@angular/core';
import { Router } from '@angular/router';
import { DxDataGridComponent } from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services';
@Component({
  selector: 'app-prepayment-gst-list',
  templateUrl: './prepayment-gst-list.component.html',
  styleUrls: ['./prepayment-gst-list.component.scss'],
})
export class PrepaymentGstListComponent implements OnInit {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;

  PrePaymentListDataSource: any[] = [];
  readonly allowedPageSizes: any = [10, 20, 'all'];
  displayMode: any = 'full';
  isEditReadOnly: boolean = false;
  showPageSizeSelector = true;
  selectedPrePayment: any;
  showFilterRow = true;
  showHeaderFilter = true;
  addPrepaymentPopupOpened: boolean = false;
  editPrePaymentPopupOpened: boolean = false;
  isFilterRowVisible: boolean = false;
  isFilterOpened = false;
  canAdd = false;
  canEdit = false;
  canView = false;
  canDelete = false;
  canApprove = false;
  canPrint = false;
  selected_Company_id: any;

  addButtonOptions = {
    text: 'New',
    icon: 'bi bi-file-earmark-plus',
    type: 'default',
    stylingMode: 'contained',
    hint: 'Add new entry',
    onClick: () => {
      // Run inside Angular's zone
      this.ngZone.run(() => this.addPrepayment());
    },
    elementAttr: { class: 'add-button' },
  };

  //=================================refresh=============================
  refreshButtonOptions = {
    icon: 'refresh',
    hint: 'Refresh',
    onClick: () => this.refreshGrid(),
    text: '',
  };

  gridButtons = [
    'edit',
    {
      name: 'delete',
      visible: (e: any) => e.row?.data?.TRANS_STATUS?.trim() === 'Open',
    },
  ];

  constructor(
    private dataservice: DataService,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {
    this.get_PrePaymentList();
  }

  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
    this.cdr.detectChanges();
  };

  //========================Export data ==========================
  onExporting(event: any) {
    const fileName = 'PrePaymentInvoice';
    this.dataservice.exportDataGrid(event, fileName);
  }

  refreshGrid() {
    if (this.dataGrid?.instance) {
      this.dataGrid.instance.refresh();
      // Or reload data from API if needed
      this.get_PrePaymentList();
    }
  }

  addPrepayment() {
    this.addPrepaymentPopupOpened = true;
  }

  handleClose() {
    this.addPrepaymentPopupOpened = false;
    this.editPrePaymentPopupOpened = false;
    this.get_PrePaymentList();
  }

  ngOnInit(): void {

    const menuResponse = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );

    const menuGroups = menuResponse.MenuGroups || [];

    const packingRights = menuGroups
      .flatMap((group: any) => group.Menus)
      .find((menu: any) => menu.Path === '/pre-payment');

    if (packingRights) {
      this.canAdd = packingRights.CanAdd;
      this.canEdit = packingRights.CanEdit;
      this.canDelete = packingRights.CanDelete;
      this.canPrint = packingRights.CanPrint;
      this.canView = packingRights.canView;
      this.canApprove = packingRights.CanApprove;
    }

    this.sesstion_Details();
    this.get_PrePaymentList();
  }

  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');

    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;
  }

  get_PrePaymentList() {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataservice.get_PrePayment_List(payload).subscribe((res: any) => {
      this.PrePaymentListDataSource = res.Data;
    });
  }

  onEditingStart(event: any) {
    event.cancel = true;
    const status = event.data?.TRANS_STATUS?.trim();
    this.isEditReadOnly = status === 'Approved';
    this.editPrePaymentPopupOpened = true;
    this.selectPrePayment(event);
  }

  //   ;
  //

  statusCellRender(cellElement: any, cellInfo: any) {
    const status = (cellInfo.data.TRANS_STATUS || '').trim();

    // Clean up existing content to avoid duplicates
    while (cellElement.firstChild) {
      cellElement.removeChild(cellElement.firstChild);
    }

    const icon = document.createElement('i');
    icon.className = 'fas fa-flag';
    icon.style.fontSize = '18px';

    icon.style.color = status === 'Approved' ? 'green' : 'orange';
    icon.title = status === 'Approved' ? 'Approved' : 'Open';

    icon.style.display = 'flex';
    icon.style.justifyContent = 'center';
    icon.style.alignItems = 'center';

    cellElement.appendChild(icon);
  }

  selectPrePayment(event: any) {
    const id = event.data.TRANS_ID;

    this.dataservice.Select_PrePayment(id).subscribe((res: any) => {
      // Store original string if needed
      this.selectedPrePayment = {
        ...res.Data,
        TRANS_STATUS: res.Data.TRANS_STATUS === 'Approved', // ✅ boolean for checkbox
      };
    });
  }

  DeletePrePayment(event: any) {
    const id = event.data.TRANS_ID;
    this.dataservice.Delete_PrePayment(id).subscribe((res: any) => {
      if (res.Message === 'Success') {
        notify(
          {
            message: 'Deleted successfully',
            position: { at: 'top right', my: 'top right' },
            displayTime: 500,
          },
          'success',
        );
      }
    });
  }
}
