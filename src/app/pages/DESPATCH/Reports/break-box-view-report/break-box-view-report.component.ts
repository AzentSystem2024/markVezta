import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import {
  DxDataGridComponent,
  DxValidationGroupComponent,
} from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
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
      (item: any) =>
        item.PACKING_ID === rowData.PACKING_ID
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
    this.dataService.exportDataGridReport(event, 'Break Box View Report');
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
