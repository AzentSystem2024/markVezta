import {
    ChangeDetectorRef,
    Component,
    OnInit,
    ViewChild
} from '@angular/core';
import notify from 'devextreme/ui/notify';
import { TransferInApproveFormComponent } from 'src/app/features/operations/pages/transfer-in/transfer-in-approve-form/transfer-in-approve-form.component';
import { TransferInEditFormComponent } from 'src/app/features/operations/pages/transfer-in/transfer-in-edit-form/transfer-in-edit-form.component';
import { TransferInNewFormComponent } from 'src/app/features/operations/pages/transfer-in/transfer-in-new-form/transfer-in-new-form.component';
import { TransferInVerifyFormComponent } from 'src/app/features/operations/pages/transfer-in/transfer-in-verify-form/transfer-in-verify-form.component';
import { TransferInViewFormComponent } from 'src/app/features/operations/pages/transfer-in/transfer-in-view-form/transfer-in-view-form.component';
import { DataService } from 'src/app/services';
@Component({
  selector: 'app-transfer-in',
  templateUrl: './transfer-in.component.html',
  styleUrls: ['./transfer-in.component.scss'],
})
export class TransferInComponent implements OnInit {
  @ViewChild(TransferInNewFormComponent, { static: false })
  transferInNewForm!: TransferInNewFormComponent;
  @ViewChild(TransferInEditFormComponent, { static: false })
  transferInEditForm!: TransferInEditFormComponent;
  @ViewChild(TransferInVerifyFormComponent, { static: false })
  transferInVerifyForm!: TransferInVerifyFormComponent;
  @ViewChild(TransferInApproveFormComponent, { static: false })
  transferInApproveForm!: TransferInApproveFormComponent;
  @ViewChild(TransferInViewFormComponent, { static: false })
  transferInViewForm!: TransferInViewFormComponent;

  width: any = '100vw';
  height: any = '100vh';
  isTransferInNewFormVisible: boolean = false;
  isTransferInEditPopUpVisible: boolean = false;
  isTransferInVerifyPopUpVisible: boolean = false;
  isTransferInApprovePopUpVisible: boolean = false;
  isTransferInViewPopUpVisible: boolean = false;
  storeId = 3;
  transferInLogDataGrid: any;
  selectedRowData: any;

  customButtons = [
    {
      hint: 'Verify',
      icon: 'check',
      text: 'Verify',
      onClick: (e: any) => this.onVerifyClick(e),
      visible: (e: any) =>
        e.row.data.STATUS !== 'Verified' && e.row.data.STATUS !== 'Approved',
    },
    {
      hint: 'Approve',
      icon: 'check',
      text: 'Approve',
      onClick: (e: any) => this.onApproveClick(e),
      visible: (e: any) =>
        e.row.data.STATUS == 'Verified' && e.row.data.STATUS !== 'Approved',
    },
    {
      hint: 'View',
      icon: 'detailslayout', // You can change this to an appropriate icon
      text: 'View',
      onClick: (e: any) => this.onViewClick(e),
      visible: (e: any) => e.row.data.STATUS === 'Approved',
    },
  ];

  allButtonsEditDelete = [
    {
      name: 'edit',
      visible: (e: any) => e.row.data.STATUS !== 'Approved',
    },
    {
      name: 'delete',
      visible: (e: any) =>
        e.row.data.STATUS !== 'Approved' && e.row.data.STATUS !== 'Verified',
    },
  ];

  constructor(
    private service: DataService,
    private change: ChangeDetectorRef,
  ) {}

  onVerifyClick = (e: any) => {
    e.cancel = true;
    const id = e.row.data.ID;
    this.isTransferInVerifyPopUpVisible = true;
    this.change.detectChanges();
    this.service.selectTransferInData(id, this.storeId).subscribe((res) => {
      this.selectedRowData = res.data[0];
    });
  };

  onApproveClick = (e: any) => {
    e.cancel = true;
    const id = e.row.data.ID;
    this.isTransferInApprovePopUpVisible = true;
    this.change.detectChanges();
    this.service.selectTransferInData(id, this.storeId).subscribe((res) => {
      this.selectedRowData = res.data[0];
    });
  };

  onViewClick = (e: any) => {
    e.cancel = true;
    const id = e.row.data.ID;
    this.isTransferInViewPopUpVisible = true;
    this.change.detectChanges();
    this.service.selectTransferInData(id, this.storeId).subscribe((res) => {
      this.selectedRowData = res.data[0];
    });
  };

  openTranserInNewForm() {
    this.isTransferInNewFormVisible = true;
  }

  saveTransferInData() {
    const data = this.transferInNewForm.getNewTransferInData();

    this.service.saveTransferInData(data).subscribe((res) => {
      if ((res.Message = 'Success')) {
        notify(
          {
            message: 'Data Saved Successfully',
            position: { at: 'top center', my: 'top center' },
          },
          'success',
        );
        this.getTransferInLogList();
      } else {
        notify(
          {
            message: 'Your Data Not Saved',
            position: { at: 'top right', my: 'top right' },
          },
          'error',
        );
      }
    });
  }

  updateTransferInData() {
    const data = this.transferInEditForm.getNewTransferInData();

    this.service.updateTransferInData(data).subscribe((res) => {
      if ((res.Message = 'Success')) {
        notify(
          {
            message: 'Data Updated Successfully',
            position: { at: 'top center', my: 'top center' },
          },
          'success',
        );
        this.isTransferInEditPopUpVisible = false;
        this.getTransferInLogList();
      } else {
        notify(
          {
            message: 'Your Data Not Updated',
            position: { at: 'top right', my: 'top right' },
          },
          'error',
        );
      }
    });
  }

  verifyTransferInData() {
    const data = this.transferInVerifyForm.getNewTransferInData();

    this.service.verifyTransferInData(data).subscribe((res) => {
      if ((res.Message = 'Success')) {
        notify(
          {
            message: 'Data Verified Successfully',
            position: { at: 'top center', my: 'top center' },
          },
          'success',
        );
        this.isTransferInVerifyPopUpVisible = false;
        this.getTransferInLogList();
      } else {
        notify(
          {
            message: 'Your Data Not Verified',
            position: { at: 'top right', my: 'top right' },
          },
          'error',
        );
      }
    });
  }

  approveTransferInData() {
    const data = this.transferInApproveForm.getNewTransferInData();

    this.service.approveTransferInData(data).subscribe((res) => {
      if ((res.Message = 'Success')) {
        notify(
          {
            message: 'Data Approved Successfully',
            position: { at: 'top center', my: 'top center' },
          },
          'success',
        );
        this.isTransferInApprovePopUpVisible = false;
        this.getTransferInLogList();
      } else {
        notify(
          {
            message: 'Your Data Not Approved',
            position: { at: 'top right', my: 'top right' },
          },
          'error',
        );
      }
    });
  }

  getTransferInLogList() {
    this.service.getTransferInLogList(this.storeId, '', '').subscribe((res) => {
      this.transferInLogDataGrid = res.data;
    });
  }

  onEditingRow(event: any): void {
    event.cancel = true;
    const Id = event.data.ID;
    this.isTransferInEditPopUpVisible = true;
    this.service.selectTransferInData(Id, this.storeId).subscribe((res) => {
      this.selectedRowData = res.data[0];
    });
  }

  formatTrInDate(rowData: any): string {
    const celldate = rowData.TRIN_DATE;
    if (!celldate) return '';

    const date = new Date(celldate);

    // Format the date using the user's system locale
    const formattedDate = date.toLocaleDateString(); // Formats according to the user's system date format

    return formattedDate; // Return only the date part
  }
  ngOnInit(): void {
    this.getTransferInLogList();
  }
}
