import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  NgModule,
  NgZone,
  Output,
  SimpleChanges,
  OnChanges,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import {
  DxSelectBoxModule,
  DxTextAreaModule,
  DxDateBoxModule,
  DxFormModule,
  DxTextBoxModule,
  DxCheckBoxModule,
  DxRadioGroupModule,
  DxFileUploaderModule,
  DxDataGridModule,
  DxButtonModule,
  DxValidatorModule,
  DxProgressBarModule,
  DxPopupModule,
  DxDropDownBoxModule,
  DxToolbarModule,
  DxTabPanelModule,
  DxTabsModule,
  DxNumberBoxModule,
  DxDataGridComponent,
} from 'devextreme-angular';
import {
  DxoItemModule,
  DxoFormItemModule,
  DxoLookupModule,
  DxiItemModule,
  DxiGroupModule,
  DxoSummaryModule,
} from 'devextreme-angular/ui/nested';
import { FormTextboxModule } from 'src/app/components';
import { AddCreditNoteModule } from 'src/app/features/accounts/pages/credit-note/add-credit-note/add-credit-note.component';
import { EditCreditNoteModule } from 'src/app/features/accounts/pages/credit-note/edit-credit-note/edit-credit-note.component';
import { ViewCreditNoteModule } from 'src/app/features/accounts/pages/credit-note/view-credit-note/view-credit-note.component';
import { DataService } from 'src/app/services';
import { Router } from '@angular/router';
import CustomStore from 'devextreme/data/custom_store';
import { AddInvoiceComponent } from '../../../../operations/pages/invoice/add-invoice/add-invoice.component';
import notify from 'devextreme/ui/notify';
import { confirm } from 'devextreme/ui/dialog';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';


@Component({
  selector: 'app-transfer-out-inventory-add-mark',
  templateUrl: './transfer-out-inventory-add-mark.component.html',
  styleUrls: ['./transfer-out-inventory-add-mark.component.scss']
})
export class TransferOutInventoryAddMarkComponent implements OnChanges {
  @Input() isEditing: boolean = false;
  @Input() EditingResponseData: any;
  @Input() selectedDocStatus: any;
  @Input() status: any;
  @Input() isReadOnlyMode: any;
  @Input() ActionStatus: any = {};
  @Output() popupClosed = new EventEmitter<void>();
  @ViewChild(AddInvoiceComponent) addInvoiceComp!: AddInvoiceComponent;
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;
  @ViewChild('popupGridRef', { static: false })
  popupGridRef!: DxDataGridComponent;
  @ViewChild('itemsGridRef', { static: false })
  itemsGridRef!: DxDataGridComponent;
  isApproved: boolean = false;
  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showHeaderFilter: true;
  showFilterRow = true;
  isFilterOpened = false;
  filterRowVisible: boolean = false;
  isFilterRowVisible: boolean = false;
  auto: string = 'auto';
  isPopupVisible: boolean = false;
  isPopupGridLoading: boolean = false;
  isSaving: boolean = false;
  items: any[] = [];
  sessionData: any;
  selected_Company_id: any;
  selected_fin_id: any;
  distributorList: any;
  userId: any;
  selectedCompanyName: any;
  item: any[] = [];

  get shouldShowApproveCheckbox(): boolean {
    const currentStatus = (this.status || '').toString().toLowerCase();
    const currentActionStatus = (this.ActionStatus || '').toString().toLowerCase();
    const currentDocStatus = (this.selectedDocStatus || '').toString().toUpperCase();

    if (currentDocStatus === 'VERIFY') return false;
    if (currentStatus === 'approvescreen') return false;
    if (currentStatus === 'verifyscreen') return false;
    if (currentActionStatus === 'approve') return false;

    return true;
  }

  deleteRow = (e: any) => {
    const rowData = e.row.data;
    const index = this.transferOutFormData.DETAILS.findIndex(
      (item: any) => item.BARCODE === rowData.BARCODE,
    );
    if (index !== -1) {
      this.transferOutFormData.DETAILS.splice(index, 1);
      this.transferOutFormData.DETAILS.forEach((row: any, i: number) => {
        row.SL_NO = i + 1;
      });
      this.transferOutFormData.DETAILS = [...this.transferOutFormData.DETAILS];
      this.updateNetAmount();
    }
  };

  getSaveButtonText(): string {
    if (this.isReadOnlyMode) {
      return 'PDF';
    }

    if (this.isSaving) {
      if (
        this.selectedDocStatus === 'VERIFY' ||
        this.ActionStatus === 'Approve'
      ) {
        return 'Approving...';
      }
      if (
        this.selectedDocStatus === 'OPEN' &&
        (this.status === 'VerifyScreen' || this.ActionStatus === 'VerifyScreen')
      ) {
        return 'Verifying...';
      }
      if (this.isEditing) {
        return this.transferOutFormData.IS_APPROVED
          ? 'Committing...'
          : 'Updating...';
      }
      return this.transferOutFormData.IS_APPROVED
        ? 'Committing...'
        : 'Saving...';
    }

    if (
      this.selectedDocStatus === 'VERIFY' ||
      this.ActionStatus === 'Approve'
    ) {
      return 'Approve';
    }
    if (
      this.selectedDocStatus === 'OPEN' &&
      (this.status === 'VerifyScreen' || this.ActionStatus === 'VerifyScreen')
    ) {
      return 'Verify';
    }
    if (this.isEditing) {
      return this.transferOutFormData.IS_APPROVED
        ? 'Update & Commit'
        : 'Update';
    }
    return this.transferOutFormData.IS_APPROVED ? 'Save & Commit' : 'Save';
  }

  onCellValueChanged(e: any) {

    if (e.column?.dataField !== 'ITEM_ID') {
      return;
    }

    const selectedItemId = e.value;

    console.log('Selected Item ID:', selectedItemId);
    console.log('Grid Row:', e.data);

    if (!selectedItemId) {
      return;
    }

    const payload = {
      ITEM_ID: selectedItemId
    };

    console.log('Item Details Payload:', payload);

    this.dataService.getItemBind(payload).subscribe({
      next: (response: any) => {

        console.log('Item Details Response:', response);

        const itemDetails = response?.Data
          ? Array.isArray(response.Data)
            ? response.Data[0]
            : response.Data
          : response;

        console.log('Extracted Item Details:', itemDetails);

        if (!itemDetails) {
          console.warn('Item details are empty');
          return;
        }

        // Get selected row
        const rowData = e.data;

        // Bind API response values
        rowData.ITEM_ID = selectedItemId;
        rowData.BARCODE = itemDetails.BARCODE ?? '';
        rowData.DESCRIPTION = itemDetails.DESCRIPTION ?? '';
        rowData.UOM = itemDetails.UOM ?? '';
        rowData.COST = Number(itemDetails.COST) || 0;

        rowData.QUANTITY_AVAILABLE =
          Number(
            itemDetails.QUANTITY_AVAILABLE ??
            itemDetails.QTY_AVAILABLE
          ) || 0;

        rowData.QUANTITY = 0;
        rowData.netAmount = 0;

        // Refresh Angular datasource
        this.transferOutFormData.DETAILS = [
          ...this.transferOutFormData.DETAILS
        ];

        // Refresh DevExtreme grid
        this.itemsGridRef?.instance.refresh();

        // Recalculate total
        this.updateNetAmount();

        console.log(
          'Final Updated Row:',
          rowData
        );
      },

      error: (error: any) => {
        console.error(
          'Get Item Details API Error:',
          error
        );
      }
    });
  }

  onCellPrepared(e: any) {
    if (e.rowType === 'data' && e.column.dataField === 'QUANTITY') {
      const val = Number(e.value) || 0;
      if (val <= 0) {
        e.cellElement.classList.add('invalid-zero-qty-cell');
      } else {
        e.cellElement.classList.add('editable-qty-cell');
      }
    }
  }
  // itemsForInventory: any[] = [];
  barcodeList: any;
  canAdd: any;
  canEdit: any;
  canDelete: any;
  canPrint: any;
  canView: any;
  canApprove: any;
  hideCost: any;
  matrix: any;
  storeFromSession: any;
  stores: any;
  reasons: any;
  departments: any[] = [];
  transferOutFormData: any = {
    COMPANY_ID: '',
    STORE_ID: '',
    TRANSFER_DATE: new Date(),
    DEST_STORE_ID: '',
    NET_AMOUNT: '',
    FIN_ID: '',
    USER_ID: '',
    NARRATION: '',
    REASON_ID: '',
    DEPT_ID: '',
    IS_APPROVED: false,
    DETAILS: [
      {
        SL_NO: 1,
        ITEM_ID: null,
        ITEM_CODE: '',
        BARCODE: '',
        DESCRIPTION: '',
        UOM: '',
        COST: 0,
        QUANTITY_AVAILABLE: 0,
        QUANTITY: 0,
        AMOUNT: 0
      }
    ] // <-- start empty
  };
  userID: any;
  finID: any;
  companyID: any;
  storename: any;
  netamount: any;
  StoreIDData: any;
  IS_HQ_App: boolean = false;
  transferstores: any[] = [];
  selectedStoreId: any;
  StoreId: any;
  companyList: any[] = [];

  constructor(
    private dataService: DataService,
    private router: Router,
    private ngZone: NgZone,
  ) { }

  ngOnInit() {
    console.log('--------------Status-------------:', this.ActionStatus);
    console.log(this.isReadOnlyMode, 'READONLYMODE');

    // always fetch fresh number when popup opens

    const currentUrl = this.router.url;

    const menuResponse = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    this.IS_HQ_App = menuResponse.GeneralSettings.IS_HQ_APP;

    this.userID = menuResponse.USER_ID;
    this.finID = menuResponse.FINANCIAL_YEARS[0].FIN_ID;
    this.companyID = menuResponse.SELECTED_COMPANY.COMPANY_ID;
    console.log(this.companyID, 'COMPANYIDDDDDDDDDD');
    const menuGroups = menuResponse.MenuGroups || [];
    this.storeFromSession = menuResponse.Configuration[0].STORE_ID;
    this.storename = menuResponse.Configuration[0].STORE_NAME;
    const packingRights = menuGroups
      .flatMap((group) => group.Menus)
      .find((menu) => menu.Path === '/transfer-out-inventory');
    if (!this.isEditing) {
      this.getTransferNoMark();
    }

    if (packingRights) {
      this.canAdd = packingRights.CanAdd;
      this.canEdit = packingRights.CanEdit;
      this.canDelete = packingRights.CanDelete;
      this.canPrint = packingRights.CanPrint;
      this.canView = packingRights.canView;
      this.hideCost = packingRights?.HideCost ?? false;
      this.canApprove = packingRights.CanApprove;
    }
    if (menuResponse.GeneralSettings.ENABLE_MATRIX_CODE == true) {
      this.getItemsList();
    } else {
      this.getItemsList();
    }
    this.getReasonsDropdown();
    this.sesstion_Details();
    this.getCustomerOrUnitLst();
    this.getItemDropdown();

    // this.items = [];
    // this.addEmptyRow();
  }
  ngOnChanges(changes: SimpleChanges) {
    if (
      changes['EditingResponseData'] &&
      changes['EditingResponseData'].currentValue
    ) {
      this.isEditDataAvailable();
    }
  }
  onRowInserted(e: any) {
    // Assign SL_NO as the row count
    e.data.SL_NO = this.transferOutFormData.DETAILS.length;

    // Re-index all rows to keep SL_NO in sequence
    this.transferOutFormData.DETAILS.forEach((row: any, index: number) => {
      row.SL_NO = index + 1;
    });
  }

  isEditDataAvailable() {
    if (!this.isEditing || !this.EditingResponseData) return;

    const data = this.EditingResponseData;
    this.StoreIDData = data.DEST_STORE_ID; // pre-select store in dropdown

    this.transferOutFormData = {
      TRANS_ID: data.TRANS_ID,
      // ID: data.ID,
      TRANSFER_DATE: data.TRANSFER_DATE ? new Date(data.TRANSFER_DATE) : null,
      DEST_STORE_ID: data.STORE_ID,
      REASON_ID: data.REASON_ID,
      DEPT_ID: data.DEPT_ID,
      DETAILS: data.DETAILS ? [...data.DETAILS] : [],
      NARRATION: data.NARRATION || '',
      NET_AMOUNT: data.NET_AMOUNT,
      DOC_NO: data.DOC_NO,
      IS_APPROVED: data.IS_APPROVED || false,
    };
    this.transferOutFormData.DETAILS.forEach((row: any, index: number) => {
      row.SL_NO = index + 1;
    });

    this.transferOutFormData.DETAILS = [...this.transferOutFormData.DETAILS];

    setTimeout(() => {
      this.itemsGridRef?.instance.refresh();
    });
    console.log('Bound transferOutFormData:', this.transferOutFormData);
  }


  sesstion_Details() {
    this.sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');
    this.userId = this.sessionData.USER_ID;
    this.selected_Company_id = this.sessionData.SELECTED_COMPANY.COMPANY_ID;
    this.selectedCompanyName = this.sessionData.SELECTED_COMPANY.COMPANY_NAME;

    this.selected_fin_id = this.sessionData.FINANCIAL_YEARS[0].FIN_ID;
    // Create dropdown data from login response
    this.companyList = [
      {
        ID: this.selected_Company_id,
        DESCRIPTION: this.selectedCompanyName
      }
    ];
  }
  getCustomerOrUnitLst() {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
      USER_ID: this.userId,
      // NAME: 'CUSTOMER',
    };

    this.dataService
      .getCustomerStateTrout_Invoice(payload)
      .subscribe((response: any) => {
        this.distributorList = response || [];
      });
  }

  getMatrixListDropdown() {
    this.barcodeList = new CustomStore({
      key: 'ID',
      load: (loadOptions: any) => {
        return this.dataService.getDropdownData('MATRIX').toPromise();
      },
    });
  }
  getItemsListDropdown() {
    this.barcodeList = new CustomStore({
      key: 'ID',
      load: (loadOptions: any) => {
        return this.dataService.getDropdownData('ITEMS').toPromise();
      },
    });
  }

  getItemDropdown() {
    const payload = {
      NAME: 'GetFG',
      COMPANY_ID: this.companyID,
    };

    this.dataService.getDropdownData(payload).subscribe({
      next: (response: any) => {
        console.log('Item Dropdown API Response:', response);

        if (Array.isArray(response?.Data)) {
          this.item = response.Data;
        } else if (Array.isArray(response)) {
          this.item = response;
        } else if (response) {
          this.item = [response];
        } else {
          this.item = [];
        }

        console.log('Final Item Dropdown:', this.item);
      },
      error: (error: any) => {
        console.error('Item Dropdown Error:', error);
        this.item = [];
      }
    });
  }

  getReasonsDropdown() {
    const payload = {
      NAME: 'REASONS',
      COMPANY_ID: this.companyID,
    };
    this.dataService.getDropdownData(payload).subscribe((response: any) => {
      this.reasons = response;
    });
  }
  onStoreChange(e: any) {
    this.selectedStoreId = e.value;
    console.log('Selected Store ID:', this.selectedStoreId);
    this.getItemsList();
  }

  onStoreValueChanged(e: any) {
    this.StoreId = e.value;
    this.getItemsList();
  }

  getItemsList() {
    const payload = {
      // STORE_ID: this.StoreId || this.StoreIDData,
      STORE_ID: this.selectedStoreId,
      FIN_ID: this.finID
    };
    this.isPopupGridLoading = true;
    this.popupGridRef?.instance?.beginCustomLoading('Loading Items...');

    this.dataService.getItemDetailsForInventory(payload).subscribe({
      next: (response: any) => {
        let list = response?.Data || [];
        if (Array.isArray(list)) {
          list = [...list].sort((a: any, b: any) => (b.ID || 0) - (a.ID || 0));
        }
        this.items = list;
        this.isPopupGridLoading = false;
        this.popupGridRef?.instance?.endCustomLoading();
      },
      error: () => {
        this.isPopupGridLoading = false;
        this.popupGridRef?.instance?.endCustomLoading();
      },
    });
  }

  onAddItems() {
    this.isPopupVisible = true; // open popup
    if (this.isPopupGridLoading) {
      setTimeout(() => {
        this.popupGridRef?.instance?.beginCustomLoading('Loading Items...');
      }, 50);
    }
  }

  onPopupHiding() { }

  onSelectItems() {
    const selectedRows = this.popupGridRef?.instance?.getSelectedRowsData();
    this.isPopupVisible = false;

    if (selectedRows && selectedRows.length > 0) {
      // remove any empty placeholder rows
      this.transferOutFormData.DETAILS =
        this.transferOutFormData.DETAILS.filter(
          (item: any) => item.BARCODE !== '' && item.DESCRIPTION !== '',
        );

      selectedRows.forEach((row: any) => {
        const exists = this.transferOutFormData.DETAILS.some(
          (item: any) => item.BARCODE === row.BARCODE,
        );
        if (!exists) {
          this.transferOutFormData.DETAILS.push({
            SL_NO: this.transferOutFormData.DETAILS.length + 1,
            ITEM_ID: row.ID,
            ITEM_CODE: row.ITEM_CODE,
            BARCODE: row.BARCODE,
            DESCRIPTION: row.DESCRIPTION,
            UOM: row.UOM,
            COST: row.COST,
            QUANTITY_AVAILABLE: row.QUANTITY_AVAILABLE,
            QUANTITY: 0,
          });
        }
      });

      this.transferOutFormData.DETAILS = [...this.transferOutFormData.DETAILS];
      this.popupGridRef?.instance?.clearSelection();
      this.updateNetAmount();
    }
  }

  // onEditorPreparing(e: any) {
  //   if (e.dataField === 'QUANTITY') {
  //     e.editorOptions = e.editorOptions || {};

  //     // Let the editor inherit row height naturally (no fixed height)
  //     e.editorOptions.elementAttr = {
  //       style: `
  //       height: 100%;
  //       margin: 0;
  //       padding: 0;
  //       display: flex;
  //       align-items: center;
  //     `,
  //     };

  //     // Make sure the input fits snugly inside
  //     e.editorOptions.inputAttr = {
  //       style: `
  //       height: 100%;
  //       padding: 0 4px;
  //       box-sizing: border-box;
  //     `,
  //     };

  //     // Remove spin buttons to prevent layout changes
  //     if (e.editorName === 'dxNumberBox') {
  //       e.editorOptions.showSpinButtons = false;
  //     }
  //     e.editorOptions.onKeyDown = (event: any) => {
  //       if (event.event.key === 'Enter') {
  //         const grid = this.itemsGridRef?.instance;
  //         const visibleRows = grid.getVisibleRows();

  //         const rowIndex = visibleRows.findIndex(
  //           (r) => r?.data === e.row?.data,
  //         );
  //         setTimeout(() => {
  //           grid.focus(grid.getCellElement(rowIndex, 'GST'));
  //         }, 50);
  //       }
  //     };
  //   }
  //   if (e.dataField === 'QUANTITY' && e.parentType === 'dataRow') {
  //     e.editorOptions.onValueChanged = (args: any) => {
  //       e.setValue(args.value); // commit to grid

  //       // update net amount using current value + grid data
  //       this.updateNetAmount(e.row.rowIndex, args.value);
  //     };
  //   }

  //   if (e.parentType === 'dataRow' && e.dataField === 'QUANTITY') {
  //     e.editorOptions.focusStateEnabled = true; // allow focus
  //     setTimeout(() => {
  //       e.component.focus(e.row.rowIndex, e.column.index); // move cursor inside cell
  //     });
  //   }
  // }

  onEditorPreparing(e: any) {

    // Item Code dropdown
    if (
      e.parentType === 'dataRow' &&
      e.dataField === 'ITEM_ID'
    ) {

      e.editorOptions.onValueChanged = (args: any) => {

        const selectedItemId = args.value;

        // Set selected Item ID
        e.setValue(selectedItemId);

        if (!selectedItemId) {
          return;
        }

        const payload = {
          ITEM_ID: selectedItemId
        };

        console.log('Selected Item ID:', selectedItemId);
        console.log('Item Details Payload:', payload);

        this.dataService.getItemBind(payload).subscribe({
          next: (response: any) => {

            console.log('Item Details Response:', response);

            // Response direct object / Data wrapper support
            const itemDetails = response?.Data
              ? Array.isArray(response.Data)
                ? response.Data[0]
                : response.Data
              : response;

            if (!itemDetails) {
              console.warn('Item details not found');
              return;
            }

            // Selected grid row
            const rowData = e.row.data;

            // Auto bind values
            rowData.ITEM_ID = selectedItemId;
            rowData.BARCODE = itemDetails.BARCODE ?? '';
            rowData.DESCRIPTION = itemDetails.DESCRIPTION ?? '';
            rowData.UOM = itemDetails.UOM ?? '';
            rowData.COST = Number(itemDetails.COST) || 0;

            rowData.QUANTITY_AVAILABLE =
              Number(itemDetails.QTY_AVAILABLE) || 0;

            // Default quantity and amount
            rowData.QUANTITY = 0;
            rowData.netAmount = 0;

            // Refresh datasource
            this.transferOutFormData.DETAILS = [
              ...this.transferOutFormData.DETAILS
            ];

            // Refresh grid
            this.itemsGridRef?.instance.refresh();

            // Recalculate amount
            this.updateNetAmount();

            console.log('Updated Grid Row:', rowData);
          },

          error: (error: any) => {
            console.error(
              'Error fetching item details:',
              error
            );
          }
        });
      };
    }


    // Quantity change
    if (
      e.parentType === 'dataRow' &&
      e.dataField === 'QUANTITY'
    ) {

      e.editorOptions.onValueChanged = (args: any) => {

        e.setValue(args.value);

        this.updateNetAmount(
          e.row.rowIndex,
          args.value
        );
      };
    }
  }

  onEditorPrepared(e: any) {
    if (e.parentType === 'dataRow' && e.dataField === 'QUANTITY') {
      setTimeout(() => {
        e.editorElement.querySelector('input')?.focus(); //  focus actual input
      });
    }
  }

  updateNetAmount(editingRowIndex?: number, newValue?: number) {
    this.transferOutFormData.NET_AMOUNT = 0;

    this.transferOutFormData.DETAILS.forEach((item: any, idx: number) => {
      let qty =
        idx === editingRowIndex
          ? Number(newValue) || 0
          : Number(item.QUANTITY) || 0;

      // Calculate row total
      item.netAmount = (Number(item.COST) || 0) * qty;

      //  Add to grand total
      this.transferOutFormData.NET_AMOUNT += item.netAmount;
    });

    this.netamount = this.transferOutFormData.NET_AMOUNT;
  }

  onSummaryCalculate(e: any) {
    if (e.name === 'netAmount') {
      if (e.summaryProcess === 'start') {
        e.totalValue = 0;
      }
      if (e.summaryProcess === 'calculate') {
        const cost = e.value.COST || 0;
        const qty = e.value.QUANTITY || 0;
        e.totalValue += cost * qty;
      }
      if (e.summaryProcess === 'finalize') {
        // Update textbox binding
        this.transferOutFormData.NET_AMOUNT = e.totalValue;
      }
    }
  }

  calculateNetAmount(rowData: any) {
    return (Number(rowData.COST) || 0) * (Number(rowData.QUANTITY) || 0);
  }

  getTransferNoMark() {
    const payload = {
      TRANS_TYPE: 14,
      COMPANY_ID: this.companyID,
    };
    this.dataService.getDocNo(payload).subscribe({
      next: (res: any) => {
        if (res) {
          this.transferOutFormData.DOC_NO = res.DOC_NO;
          console.log('âœ… New Transfer No:', res.DOC_NO);
        }
      },
      error: (err) => {
        console.error('Error fetching next transfer no:', err);
      },
    });
  }
  validateQtyIssued = (e: any) => {
    const available = e.data?.QUANTITY_AVAILABLE || 0;
    const issued = e.value || 0;
    return issued <= available;
  };

  onRowValidating(e: any) {
    let rowData = e.oldData;
    if (!rowData) {
      const grid = e.component;
      const rowIndex = grid.getRowIndexByKey(e.key);
      rowData = grid.getVisibleRows()[rowIndex]?.data || {};
    }

    const data = { ...rowData, ...e.newData };

    const available = Number(
      data.QUANTITY_AVAILABLE ?? data.QTY_AVAILABLE ?? 0,
    );
    const issued = Number(data.QUANTITY ?? data.QTY_ISSUED ?? 0);

    if (issued > available) {
      e.isValid = false;
      e.errorText = 'Qty Issued cannot be greater than Qty Available';
    } else {
      e.isValid = true;
      e.errorText = '';
    }
  }

  private formatDateLocal(date: any): string | null {
    if (!date) return null;
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // âœ… preserves local date
  }

  saveTransferOut() {
    // 1. Validate required fields
    if (!this.StoreIDData) {
      notify('Please select a Store', 'error');
      return;
    }
    if (!this.StoreIDData) {
      notify('Please select a Transfer To store', 'error');
      return;
    }


    if (
      !this.transferOutFormData.DETAILS ||
      this.transferOutFormData.DETAILS.length === 0
    ) {
      notify('Please add at least one item', 'error');
      return;
    }

    // Check zero quantity
    const zeroQtyIndex = this.transferOutFormData.DETAILS.findIndex(
      (item: any) => (Number(item.QUANTITY) || 0) <= 0,
    );

    if (zeroQtyIndex !== -1) {
      const item = this.transferOutFormData.DETAILS[zeroQtyIndex];
      notify(
        `Qty Issued cannot be 0 for item: ${item.DESCRIPTION || item.BARCODE}`,
        'error',
        3500,
      );

      const gridInstance = this.itemsGridRef?.instance;
      if (gridInstance) {
        setTimeout(() => {
          gridInstance.focus(
            gridInstance.getCellElement(zeroQtyIndex, 'QUANTITY'),
          );
        }, 50);
      }
      return;
    }

    // 2. Calculate totals
    this.transferOutFormData.NET_AMOUNT =
      this.transferOutFormData.DETAILS.reduce(
        (sum: number, item: any) =>
          sum + (Number(item.COST) || 0) * (Number(item.QUANTITY) || 0),
        0,
      );

    // 3. Create payload
    const payload = {
      ...this.transferOutFormData,
      TRANSFER_DATE: this.formatDateLocal(
        this.transferOutFormData.TRANSFER_DATE,
      ),
      USER_ID: this.userID,
      COMPANY_ID: this.companyID,
      FIN_ID: this.finID,
      DEST_STORE_ID: this.StoreIDData,
      STORE_ID: this.transferOutFormData.DEST_STORE_ID,
    };

    console.log('Final payload:', payload);

    this.isSaving = true;

    // ============================================================
    // ------------------ UPDATED APPROVAL LOGIC -------------------
    // ============================================================

    // ---------- EDIT MODE ----------
    if (this.isEditing) {
      console.log(this.selectedDocStatus, '==========');
      if (
        this.selectedDocStatus == 'VERIFY' ||
        this.ActionStatus == 'Approve' ||
        this.status == 'ApproveScreen'
      ) {
        // APPROVE API
        confirm(
          'Are you sure you want to approve this transfer?',
          'Confirm Approval',
        ).then((result) => {
          if (result) {
            this.dataService.approveTransferOutForInventoryMark(payload).subscribe({
              next: (res: any) => {
                if (res.flag === 1) {
                  notify('Transfer approved successfully!', 'success', 3000);
                  this.ngZone.run(() => {
                    this.popupClosed.emit();
                  });
                } else {
                  this.isSaving = false;
                  notify(
                    'Error approving transfer: ' + res.message,
                    'error',
                    3000,
                  );
                }
              },
              error: (err) => {
                this.isSaving = false;
                console.error('Approve error:', err);
                notify('Something went wrong while approving.', 'error', 3000);
              },
            });
          } else {
            this.isSaving = false;
          }
        });
      } else if (
        this.selectedDocStatus == 'OPEN' &&
        (this.ActionStatus == 'VerifyScreen' || this.status == 'VerifyScreen')
      ) {
        confirm(
          'Are you sure you want to Verify this transfer?',
          'Confirm Verify',
        ).then((result) => {
          if (result) {
            this.dataService.verifyTransferOutForInventoryMark(payload).subscribe({
              next: (res: any) => {
                if (res.flag === 1) {
                  notify('Transfer Verify successfully!', 'success', 3000);
                  this.ngZone.run(() => {
                    this.popupClosed.emit();
                  });
                } else {
                  this.isSaving = false;
                  notify(
                    'Error Verify transfer: ' + res.message,
                    'error',
                    3000,
                  );
                }
              },
              error: (err) => {
                this.isSaving = false;
                console.error('verifyTransferOutForInventory error:', err);
                notify('Something went wrong while Verify.', 'error', 3000);
              },
            });
          } else {
            this.isSaving = false;
          }
        });
      } else if (this.transferOutFormData.IS_APPROVED) {
        // CONFIRM â†’ APPROVE API
        confirm(
          'Are you sure you want to approve this transfer?',
          'Confirm Approval',
        ).then((result) => {
          if (result) {
            this.dataService.approveTransferOutForInventoryMark(payload).subscribe({
              next: (res: any) => {
                if (res.flag === 1) {
                  notify('Transfer approved successfully!', 'success', 3000);
                  this.ngZone.run(() => {
                    this.popupClosed.emit();
                  });
                } else {
                  this.isSaving = false;
                  notify(
                    'Error approving transfer: ' + res.message,
                    'error',
                    3000,
                  );
                }
              },
              error: (err) => {
                this.isSaving = false;
                console.error('Approve error:', err);
                notify('Something went wrong while approving.', 'error', 3000);
              },
            });
          } else {
            this.isSaving = false;
          }
        });
      } else {
        // UPDATE API
        this.dataService.updateTransferOutForInventoryMark(payload).subscribe({
          next: (res: any) => {
            if (res.flag === 1) {
              notify('Transfer updated successfully!', 'success', 3000);
              this.popupClosed.emit();
            } else {
              this.isSaving = false;
              notify('Error updating transfer: ' + res.message, 'error', 3000);
            }
          },
          error: (err) => {
            this.isSaving = false;
            console.error('Update error:', err);
            notify('Something went wrong while updating.', 'error', 3000);
          },
        });
      }

      return; // stop here
    }

    // ---------- ADD (INSERT) MODE ----------
    if (!this.isEditing) {
      if (this.transferOutFormData.IS_APPROVED) {
        // CONFIRM â†’ INSERT API
        confirm(
          'Do you want to approve & save this transfer?',
          'Confirm Save',
        ).then((result) => {
          if (result) {
            this.dataService.insertTransferOutForInventoryMark(payload).subscribe({
              next: (res: any) => {
                if (res.flag === 1) {
                  notify(
                    'Transfer saved and approved successfully!',
                    'success',
                    3000,
                  );
                  this.getTransferNoMark();
                  this.ngZone.run(() => {
                    this.popupClosed.emit();
                  });
                } else {
                  this.isSaving = false;
                  notify(
                    'Error saving transfer: ' + res.message,
                    'error',
                    3000,
                  );
                }
              },
              error: (err) => {
                this.isSaving = false;
                console.error('Save error:', err);
                notify('Something went wrong while saving.', 'error', 3000);
              },
            });
          } else {
            this.isSaving = false;
          }
        });
      } else {
        // DIRECT INSERT
        this.dataService.insertTransferOutForInventoryMark(payload).subscribe({
          next: (res: any) => {
            if (res.flag === 1) {
              notify('Transfer saved successfully!', 'success', 3000);
              this.getTransferNoMark();
              this.popupClosed.emit();
            } else {
              this.isSaving = false;
              notify('Error saving transfer: ' + res.message, 'error', 3000);
            }
          },
          error: (err) => {
            this.isSaving = false;
            console.error('Save error:', err);
            notify('Something went wrong while saving.', 'error', 3000);
          },
        });
      }
    }
  }

  formatDateDDMMMyyyy(dateStr: string) {
    const date = new Date(dateStr);
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return `${date.getDate().toString().padStart(2, '0')}-${months[date.getMonth()]
      }-${date.getFullYear().toString().slice(-2)}`;
  }

  openPDF() {
    console.log('Open PDF clicked');
    const returnId = this.EditingResponseData.TRANS_ID;
    // Example:
    this.dataService
      .selectTransferOutForInventory(returnId)
      .subscribe((res: any) => {
        this.generatePDF(res);
      });
  }

  getBase64ImageFromURL(url: string): Promise<string> {
    return fetch(url)
      .then((res) => res.blob())
      .then((blob) => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      });
  }

  async generatePDF(data: any) {
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();

    // ============================================================
    // 1) HEADER (LOGO + TITLE + RIGHT DETAILS)
    // ============================================================

    const headerY = 10;

    // --- Logo placeholder (replace with addImage if needed)
    const logoBase64 = await this.getBase64ImageFromURL(
      'assets/images/image16.png',
    );

    doc.addImage(logoBase64, 'PNG', 15, headerY, 35, 50);

    // --- Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('TRANSFER OUT', pageWidth / 2, headerY + 25, {
      align: 'center',
    });

    // ============================================================
    // 2) RIGHT SIDE DETAILS (FIXED - WRAPPING ADDED)
    // ============================================================

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);

    const formatDate = (dateStr: string) => {
      if (!dateStr) return '';
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-GB');
    };

    const rightDetails = [
      `ISSUE DATE: ${formatDate(data.TRANSFER_DATE)}`,
      `TRANSFER NO: ${data.DOC_NO}`,
      `TRANSFER FROM: ${data.COMPANY_NAME}`,
      `TRANSFER TO: ${data.STORE_CODE}`,
      `REASON: ${data.REASON_ID || ''}`,
      `NARRATION: ${data.NARRATION || ''}`,
    ];

    const rightMargin = 20; // distance from right edge
    const maxWidth = 70; // width of text block

    let y = headerY + 5;

    rightDetails.forEach((line) => {
      //  wrap long text Ø¯Ø§Ø®Ù„ Ø¹Ø±Ø¶ Ù…Ø­Ø¯Ø¯
      const wrappedText = doc.splitTextToSize(line, maxWidth);

      //  draw aligned to right
      doc.text(wrappedText, pageWidth - rightMargin, y, {
        align: 'right',
      });

      //  dynamic spacing
      y += wrappedText.length * 6;
    });

    // ============================================================
    // 2) TABLE
    // ============================================================

    const tableStartY = y + 10;

    const rows = data.DETAILS.map((item: any, index: number) => [
      index + 1,
      item.BARCODE,
      item.DESCRIPTION,
      item.UOM,
      Number(item.QUANTITY_AVAILABLE || 0).toFixed(2),
      Number(item.QUANTITY || 0).toFixed(2),
    ]);

    autoTable(doc, {
      startY: tableStartY,
      theme: 'grid',
      margin: { left: 15, right: 15 },
      styles: {
        fontSize: 9,
        cellPadding: 2,
      },

      headStyles: {
        fillColor: [200, 210, 220],
        textColor: 0,
        halign: 'center',
        fontStyle: 'bold',
      },

      columnStyles: {
        0: { cellWidth: 12, halign: 'center' },
        1: { cellWidth: 35 },
        2: { cellWidth: 60 },
        3: { cellWidth: 20, halign: 'center' },
        4: { cellWidth: 30, halign: 'right' },
        5: { cellWidth: 30, halign: 'right' },
      },

      head: [
        [
          'Sl No',
          'Barcode',
          'Description',
          'UOM',
          'QTY Available',
          'QTY Issued',
        ],
      ],

      body: rows,
    });

    // ============================================================
    // 3) OPEN PDF
    // ============================================================

    doc.output('dataurlnewwindow');
  }

  convertNumberToWords(num: number): string {
    if (num === 0) return 'Zero';

    const a = [
      '',
      'One',
      'Two',
      'Three',
      'Four',
      'Five',
      'Six',
      'Seven',
      'Eight',
      'Nine',
      'Ten',
      'Eleven',
      'Twelve',
      'Thirteen',
      'Fourteen',
      'Fifteen',
      'Sixteen',
      'Seventeen',
      'Eighteen',
      'Nineteen',
    ];

    const b = [
      '',
      '',
      'Twenty',
      'Thirty',
      'Forty',
      'Fifty',
      'Sixty',
      'Seventy',
      'Eighty',
      'Ninety',
    ];

    const inWords = (n: number, suffix: string): string => {
      if (n === 0) return '';
      if (n < 20) return a[n] + ' ' + suffix + ' ';
      return b[Math.floor(n / 10)] + ' ' + a[n % 10] + ' ' + suffix + ' ';
    };

    let str = '';

    str += inWords(Math.floor(num / 10000000), 'Crore');
    str += inWords(Math.floor((num / 100000) % 100), 'Lakh');
    str += inWords(Math.floor((num / 1000) % 100), 'Thousand');
    str += inWords(Math.floor((num / 100) % 10), 'Hundred');

    if (num > 100 && num % 100 > 0) str += 'and ';

    str += inWords(num % 100, '');

    return str.trim();
  }

  cancel() {
    this.popupClosed.emit();
  }
}
@NgModule({
  imports: [
    BrowserModule,
    DxSelectBoxModule,
    DxTextAreaModule,
    DxDateBoxModule,
    DxFormModule,
    DxTextBoxModule,
    FormTextboxModule,
    DxCheckBoxModule,
    DxRadioGroupModule,
    DxFileUploaderModule,
    DxDataGridModule,
    DxButtonModule,
    DxoItemModule,
    DxoFormItemModule,
    DxoLookupModule,
    DxValidatorModule,
    DxProgressBarModule,
    DxPopupModule,
    DxDropDownBoxModule,
    DxButtonModule,
    DxToolbarModule,
    DxiItemModule,
    DxoItemModule,
    DxTabPanelModule,
    DxTabsModule,
    DxiGroupModule,
    FormsModule,
    DxNumberBoxModule,
    DxoSummaryModule,
    AddCreditNoteModule,
    EditCreditNoteModule,
    ViewCreditNoteModule,
  ],
  providers: [],
  declarations: [TransferOutInventoryAddMarkComponent],
  exports: [TransferOutInventoryAddMarkComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TransferOutInventoryAddMarkModule { }