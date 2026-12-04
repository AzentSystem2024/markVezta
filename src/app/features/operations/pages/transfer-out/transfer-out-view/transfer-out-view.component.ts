import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-transfer-out-view',
  templateUrl: './transfer-out-view.component.html',
  styleUrls: ['./transfer-out-view.component.scss'],
})
export class TransferOutViewComponent {
  displayMode: any = 'full';
  showPageSizeSelector = true;
  isFilterRowVisible!: boolean;
  TransferOutList: any[] = [];
  auto: string = 'auto';
  formsource: any;

  summaryColumnsData = {
    totalItems: [
      {
        column: 'TRANSFER_QTY',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        showInColumn: 'TRANSFER_QTY',
        alignment: 'Right',
      },
      {
        column: 'PAIR_QTY',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        showInColumn: 'PAIR_QTY',
        alignment: 'right',
      },
      {
        column: 'TOTAL_PAIR_QTY',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        showInColumn: 'TOTAL_PAIR_QTY',
        alignment: 'right',
      },
    ],
    groupItems: [
      {
        column: 'TRANSFER_QTY',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        alignByColumn: true,
      },
      {
        column: 'PAIR_QTY',
        summaryType: 'sum',
        displayFormat: ' {0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        alignByColumn: true,
      },
      {
        column: 'TOTAL_PAIR_QTY',
        summaryType: 'sum',
        displayFormat: '{0}',
        valueFormat: { type: 'fixedPoint', precision: 2, useGrouping: true },
        alignByColumn: true,
      },
    ],
    calculateCustomSummary: (options: any) => {
      if (options.name === 'summaryRow') {
        // Custom logic if needed
      }
    },
  };
  constructor(
    private fb: FormBuilder,
    private dataservice: DataService,
  ) {
    this.formsource = this.fb.group({});
    this.get_TransferOut_List();
  }
  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
  };

  formatDate = (date: Date) => {
    if (!date) return '';
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  get_TransferOut_List() {
    //  const payload ={
    //     USER_ID : 0
    //    }
    this.dataservice.get_TransferOut_Api().subscribe((res: any) => {
      this.TransferOutList = res.Data;
    });
  }

}
