// import { Component } from '@angular/core';
import {
  ChangeDetectorRef,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  NgModule,
  ViewChild,
} from '@angular/core';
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
  DxValidationGroupModule,
  DxAutocompleteModule,
  DxTagBoxModule,
  DxDataGridComponent,
} from 'devextreme-angular';

import {
  DxoItemModule,
  DxoFormItemModule,
  DxoLookupModule,
  DxiItemModule,
  DxiGroupModule,
} from 'devextreme-angular/ui/nested';
import { DataService } from 'src/app/services/index';
import { ViewInvoiceModule } from '../../../operations/pages/invoice/view-invoice/view-invoice.component';
import { Router } from '@angular/router';
import notify from 'devextreme/ui/notify';
import DataSource from 'devextreme/data/data_source';
@Component({
  selector: 'app-aged-receivables',
  templateUrl: './aged-receivables.component.html',
  styleUrls: ['./aged-receivables.component.scss'],
})
export class AgedReceivablesComponent {
  @ViewChild(DxDataGridComponent, { static: false })
  dataGrid!: DxDataGridComponent;

  isColumnChooserVisible = false;

  tempColumns: {
    dataField: string;
    caption: string;
    visible: boolean;
  }[] = [];

  private readonly chooserColumns = [
    { dataField: 'CUSTOMER_NAME', caption: 'Customer' },
    { dataField: 'INVOICE_DATE', caption: 'Date' },
    { dataField: 'DOC_NO', caption: 'Doc No' },
    { dataField: 'AGE_0_30', caption: '0 - 30' },
    { dataField: 'AGE_31_60', caption: '31 - 60' },
    { dataField: 'AGE_61_90', caption: '61 - 90' },
    { dataField: 'AGE_91_120', caption: '91 - 120' },
    { dataField: 'AGE_121_150', caption: '121 - 150' },
    { dataField: 'AGE_151_180', caption: '151 - 180' },
    { dataField: 'AGE_ABOVE_180', caption: 'Above 180' },
    { dataField: 'TOTAL_BALANCE', caption: 'Total Balance' },
  ];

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
      viopenColumnsible: true,
    }));
  }
isFilterOpened=false;
ColumnNames:any;
  AgedList_Datasource: any;
  isFilterRowVisible: boolean = false;
  isViewInvoice: boolean = false;
  BalanceSheetReport: any = [];
  auto: string = 'auto';
  isEmptyDatagrid: boolean = true;
  expandedOnce = false;

  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  company_list: any = [];
  savedUserData: any;
  fin_id: any;
  company_id: any;
  from_Date: any;
  To_Date: any;
  TrialBalance_datasource: any;
  selected_Company_id: any;
  finID: any;
  fromDate: any;
  ToDate: any;
  formatted_from_date: any;
  formatted_To_date: any;
  HeadId: any;
  selected_fin_id: any;
  customer_list: any[] = [];
  select_customer_id: any;
  selectedInvoice: any;
  defaultDate: Date = new Date();
  selectedYear: number | null = null;
  years: number[] = [];
  monthDataSource: { name: string; value: any }[];
  selectedmonth: any = '';
  customer_details: {
    CUSTOMER_ID: any;
    SALE_ID: any;
    DATE_FROM: any;
    DATE_TO: string;
    COMPANY_ID: any;
  };
  isSummaryVisible = true;
  constructor(
    private dataservice: DataService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {
    this.sesstion_Details();
    this.get_customer_list();
    this.onToDateChange({ value: this.defaultDate });

    //============Year field dataSource===============
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= 2015; year--) {
      this.years.push(year);
    }
    this.selectedYear = currentYear;
    //============Month field dataSource===============
    this.monthDataSource = this.dataservice.getMonths();
    const currentMonth = new Date().getMonth(); // 0 = Jan, 6 = Jul, 11 = Dec
    this.selectedmonth = currentMonth;
  }
  ngOnInit() {
    // initialize with today's date
    // this.onToDateChange({ value: this.defaultDate });
    //get datasource======== function call==========
    const today = new Date();
    const SystemDate =
      today.getFullYear() +
      '-' +
      String(today.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(today.getDate()).padStart(2, '0');

    this.formatted_from_date = SystemDate;
    this.formatted_To_date = SystemDate;
    this.GET_CUSTOMER_LIST();
  }

  searchButtonOptions = {
    icon: 'search',
    hint: 'Show / Hide Filters',
    elementAttr: { class: 'toolbar-icon-btn' },
    onClick: () => this.toggleFilters(),
  };

  toggleFilterRow = (): void => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
    this.cdr.detectChanges();
  };
  toggleFilters() {
    this.isFilterOpened = !this.isFilterOpened;

    const grid = this.dataGrid?.instance; // Assuming you have @ViewChild('dataGrid') dataGrid: DxDataGridComponent;

    if (grid) {
      grid.option('filterRow.visible', this.isFilterOpened);
      grid.option('headerFilter.visible', this.isFilterOpened);
      grid.option('headerPanel.visible', this.isFilterOpened);
    }
  }

  refreshButtonOptions = {
    icon: 'refresh',
    hint: 'Refresh',
    elementAttr: { class: 'toolbar-icon-btn' },
    onClick: () => this.refreshGrid(),
    text: '',
  };

  refreshGrid() {
    if (this.dataGrid?.instance) {
      this.dataGrid.instance.refresh();
      // Or reload data from API if needed
      this.GET_CUSTOMER_LIST();
    }
  }

  applyButtonOptions = {
    width: 100,
    hint: 'Apply Filters',
    text: 'Apply',
    type: 'default',
    stylingMode: 'contained',
    elementAttr: { class: 'toolbar-icon-btn' },
    onClick: () => this.GET_CUSTOMER_LIST(),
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

  toggleSummary(): void {
    this.isSummaryVisible = !this.isSummaryVisible;

    this.summaryButtonOptions = {
      ...this.summaryButtonOptions,
      icon: this.isSummaryVisible ? 'chevrondown' : 'chevronup',
      hint: this.isSummaryVisible ? 'Hide Summary' : 'Show Summary',
    };

    this.cdr.detectChanges();
  }

   findColumnLocation = (e: any) => {
    const columnName = e.itemData;
    if (columnName != '' && columnName != null) {
      this.dataservice.makeColumnVisible(this.dataGrid, columnName);
    }
  };

  updateVisibleColumnNames() {
  if (this.dataGrid?.instance) {
    const columns = this.dataGrid.instance.getVisibleColumns();

    this.ColumnNames = columns
      .filter((col: any) => col.caption && col.dataField)
      .map((col: any) => col.caption);
  }
}

onGridOptionChanged(e: any) {
  if (
    e.name === 'columns' ||
    (e.fullName && e.fullName.includes('visible'))
  ) {
    this.updateVisibleColumnNames();
  }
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
  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData'));

    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;

    this.selected_fin_id = sessionData.FINANCIAL_YEARS[0].FIN_ID;

    const sessionYear = sessionData.FINANCIAL_YEARS;
    const financialYeaDate = sessionYear[0].DATE_FROM;

    this.formatted_from_date = financialYeaDate;
  }


  get_customer_list() {
    const payload = {
      NAME: 'CUSTOMER',
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataservice.Customer_Dropdown(payload).subscribe((res: any) => {
      this.customer_list = res;
    });
  }

  onExporting(event: any) {
    const fileName = 'AgedReceivableReport';
    this.dataservice.exportDataGridReport(event, fileName);
  }

  get_sessionstorage_data() {
    this.savedUserData = JSON.parse(sessionStorage.getItem('savedUserData'));
    this.company_list = this.savedUserData.Companies;
  }

  get_fin_id() {
    this.fin_id = this.savedUserData.FINANCIAL_YEARS;
    if (this.fin_id.length) {
      this.finID = this.fin_id[0].FIN_ID;
    }
  }

  onCompanyChange(event: any) {
    this.company_id = event.value;
  }

  onFromDateChange(event: any) {
    const rawDate: Date = new Date(event.value);
    this.formatted_from_date = this.formatDate(rawDate);
    // example: "2025-04-01"
  }

  onToDateChange(event: any) {
    const rawDate: Date = new Date(event.value);
    this.formatted_To_date = this.formatDate(rawDate);
    // example: "2025-04-01"
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  // GET_CUSTOMER_LIST() {
  //   const payload = {
  //     COMPANY_ID: this.selected_Company_id,
  //     CUSTOMER_ID: this.select_customer_id || 0,
  //     DATE_FROM: this.formatted_from_date,
  //     DATE_TO: this.formatted_To_date,
  //   };

  //   this.dataservice
  //     .Aged_receivable_report_Api(payload)
  //     .subscribe((res: any) => {
  //       this.AgedList_Datasource = res.Data;
  //     });
  // }

  GET_CUSTOMER_LIST() {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
      CUSTOMER_ID: this.select_customer_id || 0,
      DATE_FROM: this.formatted_from_date,
      DATE_TO: this.formatted_To_date,
    };

    this.AgedList_Datasource = new DataSource({
      load: () =>
        new Promise((resolve) => {
          this.dataservice
            .Aged_receivable_report_Api(payload)
            .subscribe({
              next: (res: any) => {
                const list = res.Data || [];

                this.isEmptyDatagrid = list.length === 0;

                if (list.length === 0) {
                  notify({
                    message: 'No data available',
                    type: 'warning',
                    displayTime: 2000,
                    position: {
                      at: 'top center',
                      my: 'top center',
                    },
                  });
                }

                resolve(list);
              },
              error: () => {
                this.isEmptyDatagrid = true;
                resolve([]);
              },
            });
        }),
    });
  }

  onViewClick(e: any) {
    const TRANS_TYPE_ID = e.row.data.TRANS_TYPE_ID;
    const trans_id = e.row.data.TRANS_ID;
    const customer_id = e.row.data.CUSTOMER_ID;
    const invoice_id = e.row.data.BILL_ID;

    if (customer_id) {
      this.customer_details = {
        CUSTOMER_ID: customer_id,
        SALE_ID: invoice_id,
        DATE_FROM: this.formatted_from_date,
        DATE_TO: this.formatted_To_date,
        COMPANY_ID: this.selected_Company_id,
      };
      sessionStorage.setItem(
        'customerDetails',
        JSON.stringify(this.customer_details),
      );

      // ✅ Retrieve and parse back into object
      const storedData = sessionStorage.getItem('customerDetails');
      if (storedData) {
        this.customer_details = JSON.parse(storedData);
      }

      this.router.navigate(['/aged-receivable-details']);
    }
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
    this.isViewInvoice = false;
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

    DxNumberBoxModule,
    DxValidationGroupModule,
    DxAutocompleteModule,
    DxTagBoxModule,
    ViewInvoiceModule,
  ],
  providers: [],
  declarations: [AgedReceivablesComponent],
  exports: [AgedReceivablesComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AgedReceivablesModule { }
