import {
    ChangeDetectorRef,
    Component, OnInit, ViewChild
} from '@angular/core';
import { DxDataGridComponent } from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-pay-revision',
  templateUrl: './pay-revision.component.html',
  styleUrls: ['./pay-revision.component.scss'],
})
export class PayRevisionComponent implements OnInit {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;
  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showHeaderFilter = true;
  showFilterRow = true;
  isFilterOpened = false;
  GridSource: any;
  isLoading: boolean = false;
  employeeList: any;
  editPayRevisionPopupOpened: boolean = false;
  addPayRevisionPopupOpened: boolean = false;
  verifyPayRevisionPopupOpened: boolean = false;
  approvePayRevisionPopupOpened: boolean = false;
  viewPayRevisionPopupOpened: boolean = false;
  selectedRevisionData: any = null;

  allActionButtons = [
    {
      name: 'edit',
      hint: 'Edit',
      icon: 'edit',
      text: 'Edit',
    },
    {
      name: 'delete',
      hint: 'Delete',
      icon: 'trash',
      text: 'Delete',
      visible: (e: any) => e.row.data.STATUS !== 'Approved',
    },
    {
      hint: 'Verify',
      icon: 'check',
      text: 'Verify',
      onClick: (e: any) => {
        setTimeout(() => this.onVerifyClick(e));
      },
      visible: (e: any) =>
        e.row.data.STATUS !== 'Approved' && e.row.data.STATUS !== 'Verified',
    },
    {
      hint: 'Approve',
      icon: 'check',
      text: 'Approve',
      onClick: (e: any) => {
        setTimeout(() => this.onApproveClick(e));
      },
      visible: (e: any) => e.row.data.STATUS === 'Verified',
    },
  ];

  constructor(
    private dataService: DataService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.getSalaryRevisionList();
  }

  getSalaryRevisionList() {
    this.isLoading = true;
    this.dataService.getSalaryRevisionLog().subscribe((response: any) => {
      this.employeeList = response.data.reverse();
      this.isLoading = false;
    });
  }

  getStatusFlagClass(status: string): string {
    switch (status) {
      case 'Open':
        return 'flag-open'; // White or gray
      case 'Verified':
        return 'flag-verified'; // Orange
      case 'Approved':
        return 'flag-approved'; // Green
      default:
        return '';
    }
  }

  formatDateColumn = (rowData: any): string => {
    const value = rowData.DATE;
    if (!value) return '';

    const date = new Date(value);
    if (isNaN(date.getTime())) return value;

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  formatEffectFromColumn = (rowData: any): string => {
    const value = rowData.EFFECT_FROM;
    // Same formatting logic
    const date = new Date(value);
    if (isNaN(date.getTime())) return value;

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  applyFilter() {
    this.GridSource.filter();
  }

  addSalaryRevision() {
    this.addPayRevisionPopupOpened = true;
  }

  // onEditPyRevision(e: any) {
  //   e.cancel = true;
  //   const employeeId = e.data.ID;
  //   this.dataService
  //     .selectSalaryRevision(employeeId)
  //     .subscribe((response: any) => {
  //       this.selectedRevisionData = response; // will be passed to edit component
  //       this.editPayRevisionPopupOpened = true;
  //     });
  // }

  onEditOrViewPayRevision(e: any) {
    e.cancel = true;
    const employeeId = e.data.ID;
    const status = e.data.STATUS;

    this.dataService.selectSalaryRevision(employeeId).subscribe({
      next: (response: any) => {
        this.selectedRevisionData = response;

        if (status === 'Approved') {
          this.viewPayRevisionPopupOpened = true;
        } else {
          this.editPayRevisionPopupOpened = true;
        }
      },
      error: (err) => {
        console.error('Failed to fetch salary revision:', err);
      },
    });
  }

  onVerifyClick(e: any): void {
    e.cancel = true;
    const employeeId = e.row?.data?.ID;

    if (!employeeId) {
      console.warn('No Employee ID found in row data');
      return;
    }

    this.dataService.selectSalaryRevision(employeeId).subscribe({
      next: (response: any) => {
        this.selectedRevisionData = response;
        this.verifyPayRevisionPopupOpened = true;
      },
      error: (err) => {
        console.error('Failed to fetch salary revision:', err);
      },
    });
  }

  onApproveClick(e: any): void {
    e.cancel = true;
    const employeeId = e.row?.data?.ID;

    if (!employeeId) {
      console.warn('No Employee ID found in row data');
      return;
    }

    this.dataService.selectSalaryRevision(employeeId).subscribe({
      next: (response: any) => {
        this.selectedRevisionData = response;
        this.approvePayRevisionPopupOpened = true;
      },
      error: (err) => {
        console.error('Failed to fetch salary revision:', err);
      },
    });
  }

  handleEditClose() {
    this.addPayRevisionPopupOpened = false; // closes the popup
    this.editPayRevisionPopupOpened = false;
    this.verifyPayRevisionPopupOpened = false;
    this.approvePayRevisionPopupOpened = false;
    this.selectedRevisionData = null;
    this.getSalaryRevisionList();
  }

  onDeleteSalaryRevision(e: any) {
    const salaryRevisionId = e.data.ID;
    // Optionally prevent the default delete behavior
    e.cancel = true;

    // Call your delete API
    this.dataService.deleteSalaryRevision(salaryRevisionId).subscribe(
      (response: any) => {
        if (response) {
          notify(
            {
              message: 'Salary Revision Log Deleted Successfully',
              position: { at: 'top center', my: 'top center' },
            },
            'success',
          );
          this.getSalaryRevisionList();
          // this.dataGrid.instance.refresh();
        } else {
          notify(
            {
              message: 'Your Data Not deleted',
              position: { at: 'top right', my: 'top right' },
            },
            'error',
          );
        }
        // or whatever method you use to refresh `employeeList`
      },
      (error) => {
        console.error('Error deleting employee:', error);
      },
    );
  }
}
