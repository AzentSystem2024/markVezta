import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DataService } from 'src/app/services';
import { ExportService } from 'src/app/services/export.service';

@Component({
  selector: 'app-item-stock-value',
  templateUrl: './item-stock-value.component.html',
  styleUrls: ['./item-stock-value.component.scss'],
})
export class ItemStockValueComponent {
  ItemStockValueDatasource: any[] = [];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  auto: string = 'auto';
  months: any[] = [];
  selectedMonth: string;
  payloadDate: string;
  pdfData: any;

  formatted_To_date: string;
  formatted_from_date: string;
  defaultDate: Date = new Date();
  selected_Company_id: any;
  selected_Company_name: any;
  financialYeaDate: any;
  selected_fin_id: any;
  selectedstoreId: any;

  pdfSrc: SafeResourceUrl | null = null;

  onExporting(event: any) {
    this.exportService.onExporting(event, 'item-stock-value-report');
  }

  ngOnInit() {
    const currentYear = new Date().getFullYear();
  }

  constructor(
    private dataService: DataService,
    private sanitizer: DomSanitizer,
    private exportService: ExportService,
  ) {
    this.sesstion_Details();
    this.getItemStockValue();
  }

  onFromDateChange(event: any) {
    const rawDate: Date = new Date(event.value);
    this.formatted_from_date = this.formatDate(rawDate);
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  getItemStockValue() {
    const payload = {
      // ASONDATE: this.formatted_from_date,
      STORE_ID: this.selectedstoreId,
    };
    this.dataService.getItemStockValue(payload).subscribe((res: any) => {
      this.ItemStockValueDatasource = res.ItemStockValueDetails;
    });
  }

  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData'));

    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;

    this.selected_Company_name = sessionData.SELECTED_COMPANY.COMPANY_NAME;
    const sessionYear = sessionData.FINANCIAL_YEARS;
    this.financialYeaDate = sessionYear[0].DATE_FROM;

    this.formatted_from_date = this.financialYeaDate;

    this.selected_fin_id = sessionData.FINANCIAL_YEARS[0].FIN_ID;

    this.selectedstoreId = sessionData.Configuration[0].STORE_ID;
  }

  summaryColumnsData = {
    totalItems: [
      {
        column: 'QUANTITY_AVAILABLE',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        showInColumn: 'QUANTITY_AVAILABLE',
        alignment: 'Right',
      },
      {
        column: 'COST',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        showInColumn: 'COST',
        alignment: 'Right',
      },
      {
        column: 'ITEM_VALUE',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        showInColumn: 'ITEM_VALUE',
        alignment: 'Right',
      },
    ],
    groupItems: [
      {
        column: 'QUANTITY_AVAILABLE',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        alignByColumn: true,
      },
      {
        column: 'COST',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        alignByColumn: true,
      },
      {
        column: 'ITEM_VALUE',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        alignByColumn: true,
      },
    ],
    calculateCustomSummary: (options) => {
      if (options.name === 'summaryRow') {
        // Custom logic if needed
      }
    },
  };
}
