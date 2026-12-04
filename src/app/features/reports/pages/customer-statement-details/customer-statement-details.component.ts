
import {
    ChangeDetectorRef,
    Component,
    Input, OnInit, ViewChild
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

import { DxDataGridComponent } from 'devextreme-angular';

import { filter } from 'rxjs';
import { DataService } from 'src/app/services/index';
@Component({
  selector: 'app-customer-statement-details',
  templateUrl: './customer-statement-details.component.html',
  styleUrls: ['./customer-statement-details.component.scss'],
})
export class CustomerStatementDetailsComponent implements OnInit {

  @ViewChild(DxDataGridComponent, { static: false })
  dataGrid!: DxDataGridComponent;

  @Input() CustomerDetilsData: any = {};

  isColumnChooserVisible = false;

  // Controls whether the report parameters are expanded or collapsed.
  showParameters = true;

  tempColumns: {
    dataField: string;
    caption: string;
    visible: boolean;
  }[] = [];

  private readonly chooserColumns = [
    { dataField: 'TRANS_DATE', caption: 'Date' },
    { dataField: 'DOC_NO', caption: 'Doc No' },
    { dataField: 'DOC_NAME', caption: 'Document Name' },
    { dataField: 'NARRATION', caption: 'Narration' },
    { dataField: 'DR_AMOUNT', caption: 'Debit Amount' },
    { dataField: 'CR_AMOUNT', caption: 'Credit Amount' },
  ];

  CustomerListDataSource: any[] = [];
  isEditJournalVoucher: boolean = false;
  isViewJournalVoucher: boolean = false;
  isViewDebitNote: boolean = false;
  company_list: any[] = [];
  selectedCompanyId: any;
  company_id: any;
  HEAD_ID_LIST: any[] = [];
  fin_id: any[] = [];
  customerSummaryData: any = [];
  savedUserData: any;
  selected_from_date: any;
  selected_To_date: any;
  selected_Head_Id: any;
  selected_fin_id: any;
  selectedJournalVoucher: any;
  formatted_from_date: any;
  formatted_To_date: any;
  editLedgerPopup: boolean = false;
  selectedDebitNote: any;
  isViewCreditNote: boolean = false;
  selectedCreditNote: any;
  isRetailInvoice: boolean = false;
  isViewInvoice: boolean = false;
  selectedInvoice: any;
  isViewReceipt: boolean = false;
  selectedReceipt: any;
  selected_Company_id: any;
  isReadOnlyReceipt: boolean = true;
  isEditReceipt: boolean = false;
  select_customer_id: any;
  customer_list: any;
  loadingInvoice = false;
  popupReady = false;
  selectedYear: number | null = null;
  years: number[] = [];
  monthDataSource: { name: string; value: any }[];
  selectedmonth: any = '';
  isReadOnlyInvoice: boolean = true;
  vat_title: any;
  isSummaryVisible = true;
  isFilterRowVisible = false;

  refreshButtonOptions = {
    icon: 'refresh',
    hint: 'Refresh',
    elementAttr: { class: 'toolbar-icon-btn' },
    onClick: () => this.refreshGrid(),
    text: '',
  };

  searchButtonOptions = {
    icon: 'search',
    hint: 'Show / Hide Filters',
    elementAttr: { class: 'toolbar-icon-btn' },
    onClick: () => this.toggleFilterRow(),
  };

  columnChooserButtonOptions = {
    icon: 'columnchooser',
    hint: 'Choose Columns',
    stylingMode: 'outlined',
    onClick: () => this.openColumnChooser(),
  };

  summaryButtonOptions = {
    icon: 'chevrondown',
    hint: 'Hide Summary',
    stylingMode: 'outlined',
    onClick: () => this.toggleSummary(),
  };

  //   totalItems: [
  //     // 1. Total Debitṅ
  //       column: 'NARRATION',
  //       summaryType: '',
  //       displayFormat: ' Total',
  //       valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
  //       showInColumn: 'NARRATION',
  //       alignment: 'right',
  //     },
  //       column: 'NARRATION',
  //       summaryType: '',
  //       displayFormat: ' Closing Balance',
  //       valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
  //       showInColumn: 'NARRATION',
  //       alignment: 'right',
  //     },
  //       column: 'NARRATION',
  //       summaryType: '',
  //       displayFormat: ' Grand Total',
  //       valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
  //       showInColumn: 'NARRATION',
  //       alignment: 'right',
  //     },
  //       name: 'totalDr',
  //       column: 'DR_AMOUNT',
  //       summaryType: 'sum',
  //       displayFormat: ' {0}',
  //       valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
  //       showInColumn: 'DR_AMOUNT',
  //       alignment: 'right',
  //     },
  //     // 2. Total Credit
  //       name: 'totalCr',
  //       column: 'CR_AMOUNT',
  //       summaryType: 'sum',
  //       displayFormat: ' {0}',
  //       valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
  //       showInColumn: 'CR_AMOUNT',
  //       alignment: 'right',
  //     },
  //       name: 'closingBalanceDr',
  //       summaryType: 'custom',
  //       displayFormat: ' {0}',
  //       valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
  //       showInColumn: 'DR_AMOUNT',
  //       alignment: 'right',
  //     },
  //       name: 'closingBalanceCr',
  //       summaryType: 'custom',
  //       displayFormat: '{0}',
  //       valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
  //       showInColumn: 'CR_AMOUNT',
  //       alignment: 'right',
  //     },
  //       name: 'grandTotalDr',
  //       summaryType: 'custom',
  //       displayFormat: ' {0}',
  //       valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
  //       showInColumn: 'DR_AMOUNT',
  //       alignment: 'right',
  //     },
  //       name: 'grandTotalCr',
  //       summaryType: 'custom',
  //       displayFormat: ' {0}',
  //       valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
  //       showInColumn: 'CR_AMOUNT',
  //       alignment: 'right',
  //     },
  //   ],

  //       // Closing Balance Cr

  //       // Closing Balance Dr
  //         options.totalValue =

  //       // Grand Total Cr
  //         options.totalValue =

  //       // Grand Total Dr
  //         options.totalValue =
  //   },

  summaryColumnsData: any = {
    totalItems: [],
    groupItems: [],
  };

  constructor(
    private dataService: DataService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {
    this.get_sessionstorage_data();
    this.get_fin_id();
    this.sesstion_Details();

    // Detect when component is revisited
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        if (this.router.url.includes('customer-statement-details')) {
          this.loadLedgerData();
        }
      });

    this.get_customer_list();
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= 2015; year--) {
      this.years.push(year);
    }
    this.selectedYear = currentYear;
    //============Month field dataSource===============
    this.monthDataSource = this.dataService.getMonths();
  }

  toggleFilterRow = (): void => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
    this.cdr.detectChanges();
  };

  openColumnChooser(): void {
    const grid = this.dataGrid?.instance;

    if (!grid) {
      return;
    }

    this.tempColumns = this.chooserColumns.map((column) => ({
      ...column,
      visible: grid.columnOption(column.dataField, 'visible') !== false,
    }));

    this.isColumnChooserVisible = true;
  }

  applyColumnChooser(): void {
    const grid = this.dataGrid?.instance;

    if (!grid) {
      return;
    }

    this.tempColumns.forEach((column) => {
      grid.columnOption(column.dataField, 'visible', column.visible);
    });

    this.isColumnChooserVisible = false;
  }

  cancelColumnChooser(): void {
    this.tempColumns = [];
    this.isColumnChooserVisible = false;
  }

  resetColumnSelection(): void {
    this.tempColumns = this.tempColumns.map((column) => ({
      ...column,
      visible: true,
    }));
  }

  // Expand or collapse the parameter panel.
  toggleParameters(): void {
    this.showParameters = !this.showParameters;
  }

  refreshGrid() {
    if (this.dataGrid?.instance) {
      this.dataGrid.instance.refresh();
      // Or reload data from API if needed
      this.get_customer_list();
    }
  }

  toggleSummary(): void {
    this.isSummaryVisible = !this.isSummaryVisible;

    this.updateSummaryColumnsData();

    this.summaryButtonOptions = {
      ...this.summaryButtonOptions,
      icon: this.isSummaryVisible ? 'chevrondown' : 'chevronup',
      hint: this.isSummaryVisible ? 'Hide Summary' : 'Show Summary',
    };

    this.cdr.detectChanges();
  }

  ngOnInit() {
    this.updateSummaryColumnsData();
    this.get_customer_list();

    this.loadLedgerData();

    this.customerSummaryData = this.CustomerListDataSource;
    this.dataService
      .HeadId_Dropdown_api(this.selected_Company_id)
      .subscribe((res: any) => {
        this.HEAD_ID_LIST = res.LEDGER_HEADS || [];
      });

    const today = new Date();
    const SystemDate =
      today.getFullYear() +
      '-' +
      String(today.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(today.getDate()).padStart(2, '0');

    this.formatted_from_date = SystemDate;
    this.formatted_To_date = SystemDate;
  }

  //================ Year value change ===================
  onYearChanged(e: any): void {
    this.selectedYear = e.value;
    this.selectedmonth = '';
    const currentYear = new Date().getFullYear();
    const today = new Date();
    if (this.selectedYear === currentYear) {
      // Set from date to the start of the year and to date to today
      this.formatted_from_date = new Date(this.selectedYear, 0, 1); // January 1 of the current year
      this.formatted_To_date = today; // Today's date
    } else {
      this.formatted_from_date = new Date(this.selectedYear, 0, 1); // January 1
      this.formatted_To_date = new Date(this.selectedYear, 11, 31); // December 31
    }
  }

  //================Month value change ===================
  onMonthValueChanged(e: any) {
    this.selectedmonth = e.value ?? '';
    if (this.selectedmonth === '') {
      this.formatted_from_date = new Date(this.selectedYear, 0, 1); // January 1 of the selected year
      this.formatted_To_date = new Date(this.selectedYear, 11, 31); // December 31 of the selected year
    } else {
      this.formatted_from_date = new Date(
        this.selectedYear,
        this.selectedmonth,
        1,
      );
      this.formatted_To_date = new Date(
        this.selectedYear,
        this.selectedmonth + 1,
        0,
      );
    }
  }

  async loadLedgerData() {
    
    const session = JSON.parse(sessionStorage.getItem('customerDetails') || '{}');

    this.select_customer_id = session.CUSTOMER_ID;
   
      // Read dates from the API payload
  if (session.DATE_FROM) {
    this.formatted_from_date = new Date(session.DATE_FROM);
  }

  if (session.DATE_TO) {
    this.formatted_To_date = new Date(session.DATE_TO);
  }

  // Bind the month based on DATE_FROM
  if (session.DATE_FROM) {
    const fromDate = new Date(session.DATE_FROM);

    this.selectedYear = fromDate.getFullYear();
    this.selectedmonth = fromDate.getMonth();
  }

  // Keep the selected dates in the payload
  this.selected_from_date = session.DATE_FROM;
  this.selected_To_date = session.DATE_TO;

    await this.dataService
      .Customer_statement_Details_Api(session)
      .subscribe((res: any) => {
        this.CustomerListDataSource = res.Data || [];
        this.cdr.detectChanges();
        this.customerSummaryData = this.CustomerListDataSource;
      });
  }

  get_customer_list() {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
      NAME: 'CUSTOMER',
    };
    this.dataService.Customer_Dropdown(payload).subscribe((res: any) => {
      this.customer_list = res;
    });
  }

  getSessionData(key: string) {
    const data = sessionStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }

  get_sessionstorage_data() {
    this.savedUserData = this.getSessionData('savedUserData');
    if (this.savedUserData) {
      this.company_list = this.savedUserData.Companies || [];
    }
  }

  get_fin_id() {
    this.fin_id = this.savedUserData?.FINANCIAL_YEARS || [];
    if (this.fin_id.length) {
      this.selected_fin_id = this.fin_id[0].FIN_ID;
    }
  }

  onCompanyChange(event: any) {
    this.company_id = event.value;

    this.dataService
      .HeadId_Dropdown_api(this.selected_Company_id)
      .subscribe((res: any) => {
        this.HEAD_ID_LIST = res;
      });
  }

  onFromDateChange(event: any) {
    const rawDate: Date = new Date(event.value);
    this.formatted_from_date = this.formatDate(rawDate);
  }

  onToDateChange(event: any) {
    const rawDate: Date = new Date(event.value);
    this.formatted_To_date = this.formatDate(rawDate);
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  onHeadIdChange(event: any) {
    // Optional: Update sessionStorage if needed
  }

  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');

    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;

    this.selected_fin_id = sessionData.FINANCIAL_YEARS[0].FIN_ID;
    this.vat_title = sessionData?.GeneralSettings.VAT_TITLE
  }

  formatDates(cellData: any): string {
    const date = new Date(cellData);
    if (isNaN(date.getTime())) return '';

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  }

  handleClose() {
    this.editLedgerPopup = false;
    this.editLedgerPopup = false;
    this.isViewJournalVoucher = false;
    this.isViewDebitNote = false;
    this.isViewCreditNote = false;
    this.isViewInvoice = false;
    this.isRetailInvoice = false;
    this.isViewReceipt = false;
    this.isViewCreditNote = false;
  }

  onViewClick(e: any) {
    this.selectedInvoice = null;
    this.loadingInvoice = true;
    this.popupReady = false;

    const TRANS_TYPE_ID = e.row.data.TRANS_TYPE;
    const trans_id = e.row.data.TRANS_ID;

    if (TRANS_TYPE_ID == 4) {
      this.dataService
        .selectJournalVoucher(trans_id)
        .subscribe((response: any) => {
          this.selectedJournalVoucher = response.Data;

          this.isViewJournalVoucher = true;
          this.cdr.detectChanges();
        });
    } else if (TRANS_TYPE_ID === 36) {
      this.dataService.selectDebitNote(trans_id).subscribe((response: any) => {
        this.selectedDebitNote = response.Data;
        this.isViewDebitNote = true;
        this.cdr.detectChanges();
      });
    } else if (TRANS_TYPE_ID === 37) {
      this.dataService.selectCreditNote(trans_id).subscribe((response: any) => {
        this.selectedCreditNote = response.Data;
        this.isViewCreditNote = true;
        this.cdr.detectChanges();
      });
    } else if (TRANS_TYPE_ID === 25) {

      if (this.vat_title === 'GST') {

        this.dataService.selectInvoice(trans_id)
          .subscribe((response: any) => {
            this.selectedInvoice = response.Data;

            this.isViewInvoice = true;
            this.isRetailInvoice = false;

            this.cdr.detectChanges();
          });

      } else {

        this.dataService.selectInvoiceRetail(trans_id)
          .subscribe((response: any) => {
            this.selectedInvoice = response.Data;

            this.isRetailInvoice = true;
            this.isViewInvoice = false;

            this.cdr.detectChanges();
          });

      }
    } else if (TRANS_TYPE_ID === 27) {
      this.dataService
        .selectCustomerReceipt(trans_id)
        .subscribe((response: any) => {
          this.selectedReceipt = response.Data;
          this.isViewReceipt = true;
          this.cdr.detectChanges();
        });
    } else if (TRANS_TYPE_ID === 21) {
      this.dataService
        .selectSupplierPayment(trans_id)
        .subscribe((response: any) => {
          this.selectedReceipt = response.Data;
          this.isEditReceipt = true;
          this.cdr.detectChanges();
        });
    } else {
    }
  }
  // POPUP shown → allow child to render
  onPopupShown() {
    this.popupReady = true;
    this.cdr.detectChanges();
  }

  updateSummaryColumnsData(): void {
    const moneyFormat = {
      type: 'fixedPoint',
      precision: 2,
      useGrouping: true,
    };

    const summaryFields = [
      'DR_AMOUNT',
      'CR_AMOUNT',
    ];

    this.summaryColumnsData = {
      totalItems: this.isSummaryVisible
        ? summaryFields.map((field) => ({
          column: field,
          summaryType: 'sum',
          displayFormat: '{0}',
          valueFormat: moneyFormat,
          showInColumn: field,
          alignment: 'right',
        }))
        : [],

      groupItems: this.isSummaryVisible
        ? summaryFields.map((field) => ({
          column: field,
          summaryType: 'sum',
          displayFormat: '{0}',
          valueFormat: moneyFormat,
          alignByColumn: true,
        }))
        : [],
    };

    this.cdr.detectChanges();
  }

  onExporting(event: any) {
    const fileName = 'Customer Statement Details Report';
    this.dataService.exportDataGridReport(event, fileName);
  }

  // handleClose(){
  // }
}
