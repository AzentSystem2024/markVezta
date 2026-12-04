import {
    ChangeDetectorRef,
    Component, OnInit, ViewChild
} from '@angular/core';
import { Router } from '@angular/router';
import { DxDataGridComponent } from 'devextreme-angular';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-inter-store-transfer-list',
  templateUrl: './inter-store-transfer-list.component.html',
  styleUrls: ['./inter-store-transfer-list.component.scss']
})
export class InterStoreTransferListComponent implements OnInit {
  @ViewChild(DxDataGridComponent, { static: true })
    dataGrid!: DxDataGridComponent;
  isLoading: boolean = false;
  itemsList: any;
  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  transferList:any;
  startDate:any=null;
  endDate:any;
  
  userId: any;
  companyId: any;
  columns: any;
  stockData: any[] = [];
  stockView: any;
  selectedRows: any;
  selectedRowKeys: any;
  selectedRowIndex!: number;
  editorOptions = { placeholder: 'Search column' };
  searchEnabled = true;
  allowSelectAll = true;
  selectByClick = true;
  recursive = true;
  columnChooserModes = [{
    key: 'dragAndDrop',
    name: 'Drag and drop',
  }, {
    key: 'select',
    name: 'Select',
  }];
  isFilterOpened = false;
  GridSource: any;
  isFilterInProgress = false;
  summaryVisible = false;
  ColumnNames: any;
  highlightedColumnIndex: number | null = null;
  highlightTimeout: any;
  constructor(private dataservice: DataService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ){}

  ngOnInit(){
    this.userId = sessionStorage.getItem('UserId');
    this.getStockColumns();
    this.getTransferList();
  }

  getTransferList(){
    const userid=1;
    if(this.startDate === null){
      this.startDate='2000-01-01',
      this.endDate='2050-12-31'

    }
    if(this.endDate === null){
      this.endDate='2050-12-31'

    }
    this.dataservice.getInterStoreTransferList(userid,this.startDate,this.endDate).subscribe((res:any)=>{
      this.transferList= res.dataa;
    })
  }

  getStockColumns(){
    this.isLoading = true;
    //   USER_ID: this.userId,
    //   COMPANY_ID: 1

    //     dataField: col.Name,
    //     caption: col.Title, 
    //     visible: col.Visibility,
    //     // alignment: col.Name === 'TOTAL' ? 'right' : undefined,  
    //     // groupIndex: col.Group ? 0 : undefined,
    //     text: col.caption, // Display name
    //     value: col.dataField, // Value used to identify the column
  

  }

  onDateRangeChange(event:any){
    this.startDate = new Date(event.value[0]);
    this.endDate = new Date(event.value[1]);

    this.getTransferList();
  }

  mapColumnType(type: string): string {
    switch (type) {
      case 'Int':
        return 'number';
      case 'String':
        return 'string';
      case 'Decimal':
        return 'number';
      default:
        return 'string';
    }
  }

  onExporting(event: any) {
    const fileName = 'Inter-Store-Transfer-List';
    this.dataservice.exportDataGrid(event, fileName);
  }

  onSelectionChanged(event: any) {
  // Log selected row keys
    this.selectedRowKeys = event.selectedRowKeys;  // Bind selected row keys
  }

  onRowClick(event: any) {
    this.selectedRowIndex = event.rowIndex;
  }

  filterClick = () => {
    if (this.stockData) {
      this.isFilterOpened = !this.isFilterOpened;
  
      const gridInstance = this.dataGrid.instance; // Get the grid instance directly
      gridInstance.option('filterRow.visible', this.isFilterOpened);
      gridInstance.refresh(); // Refresh the grid after any changes
  
        const focusedCellElement = document.querySelector('.dx-focused input');
        if (focusedCellElement) {
          (focusedCellElement as HTMLInputElement).blur();
        }
    }
  };
  
  
  
  
  
  

  applyFilter() {
    this.GridSource.filter();
  }

  // Dynamically return the summary configuration
  getSummaryConfig() {
    return this.summaryVisible
      ? {
        totalItems: [
          {
            column: 'QtyIssued',
            summaryType: 'sum',
            displayFormat: ' {0}',
          },
          {
            column: 'QtyReceived',
            summaryType: 'sum',
            displayFormat: '{0}', 
          },
          {
            column: 'QtyPending',
            summaryType: 'sum', 
            displayFormat: '{0}', 
          },
        ],
        }
      : null; // Return null if summary should be hidden
  }

  // // Function to toggle summary visibility
  SummaryClick = () => {
    this.summaryVisible = !this.summaryVisible; // Toggle visibility
    const dataGridInstance = this.dataGrid?.instance; // Get the data grid instance
    if (dataGridInstance) {
      dataGridInstance.option('summary', this.getSummaryConfig()); // Update the summary option
      dataGridInstance.refresh(); // Refresh the grid to apply the changes
    }
  };
  
  onContentReady = (e: any) => {
    const gridInstance = e.component;
  
    // Dynamically find and update the 'TOTAL' column alignment
    const totalColumn = gridInstance.columnOption('TOTAL');
    if (totalColumn) {
      gridInstance.columnOption('TOTAL', 'alignment', 'right');
    }
  };

// Method to handle column selection and find the column's location

//   // Find the column index using dataField

findColumnLocation = (e: any) => {

  const columnName = e.itemData.value; // The selected column's dataField value

  // Find the column index using dataField
  const columnIndex = this.columns.findIndex((col: any) => col.dataField === columnName);

  if (columnIndex !== -1) {

    // Store the column index for highlighting
    this.highlightedColumnIndex = columnIndex;

    // Trigger a grid repaint to apply the highlight
    this.dataGrid?.instance.repaint();
    clearTimeout(this.highlightTimeout); // Clear any previous timeout
    this.highlightTimeout = setTimeout(() => {
      this.highlightedColumnIndex = null; // Clear the highlight index
      this.dataGrid?.instance.repaint(); // Repaint the grid to remove the highlight
    }, 3000); 
  } else {
    this.highlightedColumnIndex = null; // Clear the highlight if column not found
  }
};

onCellPrepared = (e: any) => {
  if (e.rowType === 'header' || e.rowType === 'data') {
    // Check if the current cell belongs to the highlighted column
    if (e.columnIndex === this.highlightedColumnIndex) {
      e.cellElement.classList.add('highlight-column');
    }
  }
};

highlightColumn = (columnIndex: number) => {
  const dataGridInstance = this.dataGrid?.instance; // Get the grid instance

  if (dataGridInstance) {
    // Get the column header element
    const columnHeader = dataGridInstance.getCellElement(0, columnIndex); // Get the header cell at row index 0 (header row)
    
    if (columnHeader) {
      // Apply a class to highlight the column header
      columnHeader.classList.add('highlight-column');
    }

    // Get all the rows in the grid and highlight the cells in the selected column
    const rowCount = dataGridInstance.getVisibleRows().length;

    for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
      const cell = dataGridInstance.getCellElement(rowIndex, columnIndex); // Get the cell at the specific column and row
      if (cell) {
        
        cell.classList.add('highlight-column');
      }
    }

    // Optional: Remove the highlight after a certain duration
    setTimeout(() => {
      // Remove highlight from the header
      if (columnHeader) {
        columnHeader.classList.remove('highlight-column');
      }

      // Remove highlight from all cells in the column
      for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
        const cell = dataGridInstance.getCellElement(rowIndex, columnIndex);
        if (cell) {
          cell.classList.remove('highlight-column');
        }
      }
    }, 3000); // Remove the highlight after 3 seconds
  }
};
}
