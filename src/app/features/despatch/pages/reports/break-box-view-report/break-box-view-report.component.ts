import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import {
  DxDataGridComponent,
  DxValidationGroupComponent,
} from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver-es';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-break-box-view-report',
  templateUrl: './break-box-view-report.component.html',
  styleUrls: ['./break-box-view-report.component.scss'],
})
export class BreakBoxViewReportComponent implements OnInit {
  @ViewChild('dataGrid', { static: false })
  dataGrid!: DxDataGridComponent;

  @ViewChild('filterValidationGroup', { static: false })
  filterValidationGroup!: DxValidationGroupComponent;

  showParameters = true;
  isFilterRowVisible = false;
  isLoading = false;
  isSummaryVisible = false;
  auto: string = 'auto';

  warehouseList: any[] = [];
  selectedWarehouse: any = null;

  productionUnitList: any[] = [];
  selectedProductionUnit: any = null;

  reportDataSource: any[] = [];
  semiDataSource: any[] = [];
  popupGridDataSource: any[] = [];

  isSemiPopupVisible = false;
  selectedRowInfo: any = null;

  readonly allowedPageSizes: any = [10, 20, 50, 'all'];
  displayMode: any = 'full';

  summaryColumnsData = {
    totalItems: [
      {
        column: 'ORDER_QTY',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 0, useGrouping: true },
        alignment: 'right',
      },
      {
        column: 'STOCK_WH',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 0, useGrouping: true },
        alignment: 'right',
      },
      {
        column: 'STOCK_TRANSIT',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 0, useGrouping: true },
        alignment: 'right',
      },
      {
        column: 'STOCK_UNIT',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 0, useGrouping: true },
        alignment: 'right',
      },
      {
        column: 'STOCK_TOTAL',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 0, useGrouping: true },
        alignment: 'right',
      },
      {
        column: 'TRANSFER_QTY',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 0, useGrouping: true },
        alignment: 'right',
      },
      {
        column: 'REQUIRED_QTY',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 0, useGrouping: true },
        alignment: 'right',
      },
    ],
  };

  searchButtonOptions = {
    icon: 'search',
    hint: 'Show / Hide Filters',
    stylingMode: 'outlined',
    onClick: () => this.toggleFilterRow(),
  };

  refreshButtonOptions = {
    icon: 'refresh',
    hint: 'Refresh',
    stylingMode: 'outlined',
    onClick: () => this.refreshGrid(),
  };

  summaryButtonOptions = {
    icon: 'formula',
    hint: 'Show Summary',
    stylingMode: 'outlined',
    onClick: () => this.toggleSummary(),
  };

  constructor(
    private dataService: DataService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadDropdowns();
  }

  loadDropdowns(): void {
    // Common dropdown API for Warehouse (multi-selection)
    this.dataService.getDropdownData({ NAME: 'WAREHOUSE' }).subscribe({
      next: (res: any) => {
        const raw = Array.isArray(res) ? res : res?.Data || [];
        this.warehouseList = raw.map((item: any) => ({
          ID: item.ID !== undefined ? item.ID : item.id,
          DESCRIPTION:
            item.DESCRIPTION || item.description || item.NAME || item.name,
        }));
      },
      error: (err: any) =>
        console.error('Error fetching WAREHOUSE dropdown:', err),
    });

    // Common dropdown API for Production Unit (single selection, mandatory)
    // Note: Update NAME if the backend uses a different dropdown key
    this.dataService.getDropdownData({ NAME: 'UNITS' }).subscribe({
      next: (res: any) => {
        const raw = Array.isArray(res) ? res : res?.Data || [];
        this.productionUnitList = raw.map((item: any) => ({
          ID: item.ID !== undefined ? item.ID : item.id,
          DESCRIPTION:
            item.DESCRIPTION || item.description || item.NAME || item.name,
        }));
      },
      error: (err: any) =>
        console.error('Error fetching PRODUCTION_UNIT dropdown:', err),
    });
  }

  loadReportData(): void {
    const validationResult = this.filterValidationGroup?.instance?.validate();
    if (
      (validationResult && !validationResult.isValid) ||
      this.selectedProductionUnit === null ||
      this.selectedProductionUnit === undefined ||
      this.selectedProductionUnit === ''
    ) {
      notify(
        {
          message: 'Please select Production Unit',
          position: { at: 'top right', my: 'top right' },
        },
        'warning',
        2500,
      );
      return;
    }

    this.isLoading = true;
    if (this.dataGrid?.instance) {
      this.dataGrid.instance.beginCustomLoading('Loading report...');
    }
    this.cdr.detectChanges();

    const payload = {
      UNIT_ID: this.selectedProductionUnit,
      WH_ID:
        this.selectedWarehouse !== null &&
        this.selectedWarehouse !== undefined &&
        this.selectedWarehouse !== ''
          ? this.selectedWarehouse
          : 0,
    };

    this.dataService.getOrderPackingViewReport(payload).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.dataGrid?.instance?.endCustomLoading();
        if (res && res.Flag === 1) {
          this.reportDataSource = Array.isArray(res.Data) ? res.Data : [];
          this.semiDataSource = Array.isArray(res.SemiData) ? res.SemiData : [];
          this.showParameters = false;
        } else {
          this.reportDataSource = [];
          this.semiDataSource = [];
        }
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        this.isLoading = false;
        this.dataGrid?.instance?.endCustomLoading();
        console.error('Error loading break box view report:', err);
        this.reportDataSource = [];
        this.semiDataSource = [];
        this.cdr.detectChanges();
      },
    });
  }

  onRowPrepared(e: any): void {
    if (e.rowType === 'data' && Number(e.data?.REQUIRED_QTY) > 0) {
      e.rowElement.classList.add('required-qty-row');
    }
  }

  isSemiButtonVisible = (e: any): boolean => {
    return e?.row?.data?.REQUIRED_QTY > 0;
  };

  onSemiButtonClick = (e: any): void => {
    this.openSemiPopup(e?.row?.data);
  };

  openSemiPopup(rowData: any): void {
    if (!rowData) return;
    this.selectedRowInfo = rowData;
    this.popupGridDataSource = (this.semiDataSource || []).filter(
      (item: any) => item.PACKING_ID === rowData.PACKING_ID,
    );
    this.isSemiPopupVisible = true;
    this.cdr.detectChanges();
  }

  closeSemiPopup(): void {
    this.isSemiPopupVisible = false;
    this.popupGridDataSource = [];
    this.selectedRowInfo = null;
  }

  toggleParameters(): void {
    this.showParameters = !this.showParameters;
  }

  toggleFilterRow(): void {
    this.isFilterRowVisible = !this.isFilterRowVisible;
  }

  refreshGrid(): void {
    if (
      this.selectedProductionUnit !== null &&
      this.selectedProductionUnit !== undefined &&
      this.selectedProductionUnit !== ''
    ) {
      this.loadReportData();
    } else {
      this.dataGrid?.instance?.refresh();
    }
  }

  onExporting(event: any): void {
    event.cancel = true;

    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet('Break Box View Report');

    const mainColumns: Array<{
      header: string;
      key: string;
      width: number;
      align: 'left' | 'center' | 'right';
      isNumber: boolean;
      isDate?: boolean;
    }> = [
      {
        header: 'Date',
        key: 'DATE',
        width: 14,
        align: 'center',
        isNumber: false,
        isDate: true,
      },
      {
        header: 'Unit',
        key: 'UNIT',
        width: 18,
        align: 'left',
        isNumber: false,
      },
      {
        header: 'Category',
        key: 'CATEGORY',
        width: 18,
        align: 'left' as const,
        isNumber: false,
      },
      {
        header: 'Art No',
        key: 'ART_NO',
        width: 15,
        align: 'left' as const,
        isNumber: false,
      },
      {
        header: 'Color',
        key: 'COLOR',
        width: 14,
        align: 'left' as const,
        isNumber: false,
      },
      {
        header: 'Size',
        key: 'SIZE',
        width: 12,
        align: 'center' as const,
        isNumber: false,
      },
      {
        header: 'Order Qty',
        key: 'ORDER_QTY',
        width: 12,
        align: 'center' as const,
        isNumber: true,
      },
      {
        header: 'Order Details',
        key: 'ORDER_DETAILS',
        width: 32,
        align: 'left' as const,
        isNumber: false,
      },
      {
        header: 'Stock Warehouse',
        key: 'STOCK_WH',
        width: 17,
        align: 'center' as const,
        isNumber: true,
      },
      {
        header: 'In Transit',
        key: 'STOCK_TRANSIT',
        width: 13,
        align: 'center' as const,
        isNumber: true,
      },
      {
        header: 'Unit Stock',
        key: 'STOCK_UNIT',
        width: 13,
        align: 'center' as const,
        isNumber: true,
      },
      {
        header: 'Total Stock',
        key: 'STOCK_TOTAL',
        width: 13,
        align: 'center' as const,
        isNumber: true,
      },
      {
        header: 'Transfer Qty',
        key: 'TRANSFER_QTY',
        width: 14,
        align: 'center' as const,
        isNumber: true,
      },
      {
        header: 'Balance Required',
        key: 'REQUIRED_QTY',
        width: 17,
        align: 'center' as const,
        isNumber: true,
      },
    ];

    const semiColumns = [
      {
        header: 'Size',
        key: 'SIZE',
        width: 12,
        align: 'center' as const,
        isNumber: false,
      },
      {
        header: 'Required Qty',
        key: 'REQUIED_QTY',
        width: 14,
        align: 'center' as const,
        isNumber: true,
      },
      {
        header: 'Semi Stock',
        key: 'SEMI_STOCK',
        width: 13,
        align: 'center' as const,
        isNumber: true,
      },
      {
        header: 'Carton Break',
        key: 'BREAK_QTY',
        width: 14,
        align: 'center' as const,
        isNumber: true,
      },
      {
        header: 'Upper Stock',
        key: 'UPPER_STOCK',
        width: 14,
        align: 'center' as const,
        isNumber: true,
      },
    ];

    // Semi data starts after 1 blank separator column
    const semiStartCol = mainColumns.length + 2;

    const thinBorder = {
      top: { style: 'thin' as const, color: { argb: 'FFD0D7DE' } },
      left: { style: 'thin' as const, color: { argb: 'FFD0D7DE' } },
      bottom: { style: 'thin' as const, color: { argb: 'FFD0D7DE' } },
      right: { style: 'thin' as const, color: { argb: 'FFD0D7DE' } },
    };

    const mainHeaderFill = {
      type: 'pattern' as const,
      pattern: 'solid' as const,
      fgColor: { argb: 'FF2F5597' },
    };

    const mainDataFill = {
      type: 'pattern' as const,
      pattern: 'solid' as const,
      fgColor: { argb: 'FFEFF5FC' },
    };

    const semiHeaderFill = {
      type: 'pattern' as const,
      pattern: 'solid' as const,
      fgColor: { argb: 'FF2E7D32' },
    };

    const semiDataFill = {
      type: 'pattern' as const,
      pattern: 'solid' as const,
      fgColor: { argb: 'FFEEF7EE' },
    };

    // Header row (Row 1)
    const headerRow = worksheet.getRow(1);
    mainColumns.forEach((col, idx) => {
      const colIndex = idx + 1;
      const cell = headerRow.getCell(colIndex);
      cell.value = col.header;
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = mainHeaderFill;
      cell.border = thinBorder;
      cell.alignment = { horizontal: col.align, vertical: 'middle' };
      worksheet.getColumn(colIndex).width = col.width;
    });

    worksheet.getColumn(mainColumns.length + 1).width = 4;

    semiColumns.forEach((col, idx) => {
      const colIndex = semiStartCol + idx;
      const cell = headerRow.getCell(colIndex);
      cell.value = col.header;
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      cell.fill = semiHeaderFill;
      cell.border = thinBorder;
      cell.alignment = { horizontal: col.align, vertical: 'middle' };
      worksheet.getColumn(colIndex).width = col.width;
    });

    // Data rows starting at Row 2
    let currentRow = 2;
    const mainRows = this.reportDataSource || [];
    const semiRows = this.semiDataSource || [];

    for (const rowData of mainRows) {
      const excelRow = worksheet.getRow(currentRow);

      mainColumns.forEach((col, idx) => {
        const cell = excelRow.getCell(idx + 1);
        const val = rowData?.[col.key];
        if (col.isDate) {
          const parsedDate = val ? new Date(val) : null;
          if (parsedDate && !isNaN(parsedDate.getTime())) {
            cell.value = parsedDate;
            cell.numFmt = 'dd/mm/yyyy';
          } else {
            cell.value = val ?? '';
          }
        } else if (col.isNumber) {
          cell.value =
            val !== null && val !== undefined ? Number(val) : 0;
          cell.numFmt = '#,##0';
        } else {
          cell.value = val ?? '';
        }
        cell.fill = mainDataFill;
        cell.border = thinBorder;
        cell.alignment = { horizontal: col.align, vertical: 'middle' };
      });

      const matchingSemi = semiRows.filter(
        (item: any) => item.PACKING_ID === rowData.PACKING_ID,
      );

      // Semi data starts on the next row after the main data row
      matchingSemi.forEach((semiItem: any, semiIdx: number) => {
        const semiExcelRow = worksheet.getRow(currentRow + 1 + semiIdx);
        semiColumns.forEach((col, colIdx) => {
          const cell = semiExcelRow.getCell(semiStartCol + colIdx);
          const val = semiItem?.[col.key];
          cell.value = col.isNumber
            ? val !== null && val !== undefined
              ? Number(val)
              : 0
            : (val ?? '');
          cell.fill = semiDataFill;
          cell.border = thinBorder;
          cell.alignment = { horizontal: col.align, vertical: 'middle' };
          if (col.isNumber) {
            cell.numFmt = '#,##0';
          }
        });
      });

      currentRow += 1 + matchingSemi.length;
    }

    workbook.xlsx.writeBuffer().then((buffer) => {
      saveAs(
        new Blob([buffer], { type: 'application/octet-stream' }),
        'Break Box View Report.xlsx',
      );
    });
  }

  toggleSummary(): void {
    this.isSummaryVisible = !this.isSummaryVisible;
    this.summaryButtonOptions = {
      ...this.summaryButtonOptions,
      icon: 'formula',
      hint: this.isSummaryVisible ? 'Hide Summary' : 'Show Summary',
    };
  }
}
