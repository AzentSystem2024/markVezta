import {
    ChangeDetectorRef,
    Component,
    OnInit,
    ViewChild
} from '@angular/core';
import notify from 'devextreme/ui/notify';
import { TransferOutApproveFormComponent } from 'src/app/features/operations/pages/transfer-out/transfer-out-approve-form/transfer-out-approve-form.component';
import { TransferOutEditFormComponent } from 'src/app/features/operations/pages/transfer-out/transfer-out-edit-form/transfer-out-edit-form.component';
import { TransferOutNewFormComponent } from 'src/app/features/operations/pages/transfer-out/transfer-out-new-form/transfer-out-new-form.component';
import { TransferOutVerifyFormComponent } from 'src/app/features/operations/pages/transfer-out/transfer-out-verify-form/transfer-out-verify-form.component';
import { DataService } from 'src/app/services';
@Component({
  selector: 'app-transfer-out',
  templateUrl: './transfer-out.component.html',
  styleUrls: ['./transfer-out.component.scss'],
})
export class TransferOutComponent implements OnInit {
  @ViewChild(TransferOutNewFormComponent, { static: false })
  transferOutNewForm!: TransferOutNewFormComponent;

  @ViewChild(TransferOutEditFormComponent, { static: false })
  transferOutEditForm!: TransferOutEditFormComponent;

  @ViewChild(TransferOutVerifyFormComponent, { static: false })
  transferOutVerifyForm!: TransferOutVerifyFormComponent;

  @ViewChild(TransferOutApproveFormComponent, { static: false })
  transferOutApproveForm!: TransferOutApproveFormComponent;

  width: any = '100vw';
  height: any = '100vh';
  isTransferOutNewPopUpVisible: boolean = false;
  isTransferOutEditPopUpVisible: boolean = false;
  isTransferOutVerifyPopUpVisible: boolean = false;
  isTransferOutApprovePopUpVisible: boolean = false;
  isTransferOutViewPopUpVisible: boolean = false;
  TransferOutDataGrid: any;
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
    this.isTransferOutVerifyPopUpVisible = true;
    this.change.detectChanges();
    this.service.selectTransferOutData(id).subscribe((res) => {
      this.selectedRowData = res;
    });
  };

  onApproveClick = (e: any) => {
    e.cancel = true;
    const id = e.row.data.ID;
    this.isTransferOutApprovePopUpVisible = true;
    this.change.detectChanges();
    this.service.selectTransferOutData(id).subscribe((res) => {
      this.selectedRowData = res;
    });
  };

  onViewClick = (e: any) => {
    e.cancel = true;
    const id = e.row.data.ID;
    this.isTransferOutViewPopUpVisible = true;
    this.change.detectChanges();
    this.service.selectTransferOutData(id).subscribe((res) => {
      this.selectedRowData = res;
    });
  };

  openTransferOutForm() {
    this.isTransferOutNewPopUpVisible = true;
  }

  saveTransferOutData() {
    const data = this.transferOutNewForm.getNewTransferOutData();
    this.service.saveTransferOutData(data).subscribe((res) => {
      if ((res.Message = 'Success')) {
        notify(
          {
            message: 'Data Saved Successfully',
            position: { at: 'top center', my: 'top center' },
          },
          'success',
        );
        this.getTransferOutLogList();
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

  updateTransferOutData() {
    const data = this.transferOutEditForm.getNewTransferOutData();

    this.service.updateTransferOutData(data).subscribe((res) => {
      if ((res.Message = 'Success')) {
        notify(
          {
            message: 'Data Updated Successfully',
            position: { at: 'top center', my: 'top center' },
          },
          'success',
        );
        this.isTransferOutEditPopUpVisible = false;
        this.getTransferOutLogList();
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

  verifyTransferOutData() {
    const data = this.transferOutVerifyForm.getNewTransferOutData();

    this.service.verifyTransferOutData(data).subscribe((res) => {
      if ((res.Message = 'Success')) {
        notify(
          {
            message: 'Data Verified Successfully',
            position: { at: 'top center', my: 'top center' },
          },
          'success',
        );
        this.isTransferOutVerifyPopUpVisible = false;
        this.getTransferOutLogList();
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

  approveTransferOutData() {
    const data = this.transferOutApproveForm.getNewTransferOutData();

    this.service.approveTransferOutData(data).subscribe((res) => {
      if ((res.Message = 'Success')) {
        notify(
          {
            message: 'Data Approved Successfully',
            position: { at: 'top center', my: 'top center' },
          },
          'success',
        );
        this.isTransferOutApprovePopUpVisible = false;
        this.getTransferOutLogList();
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

  onEditingRow(event: any): void {
    event.cancel = true;
    const Id = event.data.ID;
    this.isTransferOutEditPopUpVisible = true;
    this.service.selectTransferOutData(Id).subscribe((res) => {
      this.selectedRowData = res;
    });
  }

  getTransferOutLogList() {
    this.service.getTransferOutLogData().subscribe((res) => {
      this.TransferOutDataGrid = res.data;
    });
  }

  ngOnInit(): void {
    this.getTransferOutLogList();
  }

  formatTrOutDate(rowData: any): string {
    const celldate = rowData.TRANSFER_DATE;
    if (!celldate) return '';

    const date = new Date(celldate);

    // Format the date using the user's system locale
    const formattedDate = date.toLocaleDateString(); // Formats according to the user's system date format

    return formattedDate; // Return only the date part
  }
}
