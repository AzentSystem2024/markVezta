import {
    Component,
    EventEmitter,
    Input, OnChanges, OnInit, Output,
    SimpleChanges
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { confirm } from 'devextreme/ui/dialog';
import notify from 'devextreme/ui/notify';
import jsPDF from 'jspdf';
import { DataService } from 'src/app/services';
@Component({
  selector: 'app-prepayment-posting-edit',
  templateUrl: './prepayment-posting-edit.component.html',
  styleUrls: ['./prepayment-posting-edit.component.scss'],
})
export class PrepaymentPostingEditComponent implements OnChanges, OnInit {
  @Input() selecteprepaymentData: any = {};
  @Output() popupClosed = new EventEmitter<void>();
  @Input() prepaymentpostingId: any;
  @Input() status: any;

  @Input() canApprove: boolean = false;
  selectedMonthYear!: string | number | Date;
  PrepaymentList: any;
  PREPAY_DETAIL: any;
  selected_Company_id: any;
  selected_fin_id: any;
  pdfSrc: SafeResourceUrl | null = null;
  isPdfPopupVisible: boolean = false;
  Prepoting_Add_Data: any = {
    COMPANY_ID: null,
    FIN_ID: null,
    CREATE_USER_ID: null,
    PREPAY_DETAIL: [
      {
        ID: null,
        DUE_DATE: '',
        DUE_AMOUNT: null,
      },
    ],
  };
  session_user_id: any;
  selectedRowKeys: any[] = [];
  PREPAY_DETAIL_data: any = [];
  approveValue: boolean = false;
  isEditReadOnly: boolean = false;
  selected_Rows_data: any;
  selectedstoreId: any;
  transDate: Date | string | number | null = null;
  isSaving = false;
  selectedStatus: any;

  constructor(
    private dataservice: DataService,
    private sanitizer: DomSanitizer,
  ) {
    this.get_prepayment_pending_list();
    this.sesstion_Details();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (
      changes['selecteprepaymentData'] &&
      changes['selecteprepaymentData'].currentValue
    ) {

      this.Prepoting_Add_Data = this.selecteprepaymentData;
      this.PREPAY_DETAIL_data = this.selecteprepaymentData[0].PREPAY_DETAIL;

      this.transDate = this.parseDDMMYYYY(
        this.selecteprepaymentData[0].TRANS_DATE,
      );

      this.selectedStatus = this.selecteprepaymentData[0].TRANS_STATUS;

      if (this.status === 'Viewscreen') {
        this.isEditReadOnly = true;
        this.approveValue = false;   // or true if you want the checkbox checked
        return;
      }

      // Edit icon on Verified/Approved -> View
      if (this.status === 'Editscreen') {
        this.isEditReadOnly =
          this.selectedStatus === 'Verify' ||
          this.selectedStatus === 'Approved';
      }

      // Verify badge on Open -> Verify
      else if (this.status === 'verifyscreen') {
        this.isEditReadOnly = false;
      }

      // Verify badge on Verified -> Approve
      else if (this.status === 'approvescreen') {
        this.isEditReadOnly = false;
        this.approveValue = true;   // if you want the Approve checkbox checked
      }
    }
  }
  parseDDMMYYYY(dateStr: string): Date | null {
    if (!dateStr) return null;
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day); // month is 0-based
  }

  DateChange(e: any) {
    const myDate = new Date(e.value);

    const year = myDate.getFullYear();
    const month = String(myDate.getMonth() + 1).padStart(2, '0'); // month is 0-based
    // Get the last day of the month
    const lastDay = new Date(year, myDate.getMonth() + 1, 0).getDate();
    const formattedDate = `${year}-${month}-${lastDay}`;
 // 👉 2025-07-01
    this.selectedMonthYear = formattedDate;
    // this.get_prepayment_pending_list()
  }
  ngOnInit() {
    this.sesstion_Details();
    const today = new Date();
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    this.selectedMonthYear = lastDay;

    const year = lastDay.getFullYear();
    const month = String(lastDay.getMonth() + 1).padStart(2, '0');
    const day = String(lastDay.getDate()).padStart(2, '0');

    const formattedDate = `${year}-${month}-${day}`;
 // 👉 2025-08-31t
    this.selectedMonthYear = formattedDate;
  }
  get_prepayment_pending_list() {
    // this.dataservice.Prepayment_pending_list(payload).subscribe((res:any)=>{
    //
    // this.PrepaymentList=  res.Data
    // })
  }
  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');

    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;

    this.selected_fin_id = sessionData.FINANCIAL_YEARS[0].FIN_ID;

    this.session_user_id = sessionData.USER_ID;
    this.selectedstoreId = sessionData.Configuration[0].STORE_ID;
  }

  onSelectionChanged(event: any) {
    this.selected_Rows_data = event.selectedRowsData;

    // // Transform selected rows into required format
    //   this.PREPAY_DETAIL = selected_Rows_data.map((row: any, index: number) => ({
    //   ID: row.ID ,  // use row.ID if exists, else index
    //   DUE_DATE: row.INVOICE_DATE, // ensure ISO format
    //   DUE_AMOUNT: row.DUE_AMOUNT
    // }));

    // console.log(this.PREPAY_DETAIL)
  }

  onApprovedChanged(event: any) {

    // const isChecked = event.value;
    // if (isChecked) {
    //   this.approveAdvancePopUp = true;
    // } else {
    //   this.approveAdvancePopUp = false;
    // }
  }
  Update_Prepayment() {
    const rawData = {
      ...this.Prepoting_Add_Data,
      PREPAY_DETAIL: this.selected_Rows_data,
    };

    // ✅ Final payload
    const payload = {
      TRANS_ID: this.selecteprepaymentData[0].TRANS_ID,
      COMPANY_ID: this.selected_Company_id,
      FIN_ID: this.selected_fin_id,
      STORE_ID: this.selectedstoreId,
      CREATE_USER_ID: this.session_user_id,
      PREPAY_DETAIL: this.PREPAY_DETAIL_data,
    };

    this.isSaving = true;
    if (this.approveValue || this.selectedStatus == 'Verify') {
      confirm(
        'It will approve and commit. Are you sure you want to commit?',
        'Confirm Commit',
      ).then((result) => {
        if (result) {
          this.dataservice.Approve_prepayment_data(payload).subscribe(
            (res: any) => {
              this.isSaving = false;

              notify(
                {
                  message: 'Prepayment approved and committed successfully',
                  position: { at: 'top right', my: 'top right' },
                  displayTime: 500,
                },
                'success',
              );
              this.popupClosed.emit();
            },
            (error) => {
              this.isSaving = false; // ✅ STOP loading
              console.error(error);
              notify(
                'Failed to approve Prepayment. Please try again.',
                'error',
                2000,
              );
            },
          );
          // } else {
          //   notify('Approval cancelled.', 'info', 2000);
        }
      });
    } else if (this.status === 'verifyscreen' && this.selectedStatus == 'Open') {
      this.dataservice.Verify_prepayment_data(payload).subscribe(
        (res: any) => {
          this.isSaving = false;
          notify(
            {
              message: 'Prepayment posting updated successfully',
              position: { at: 'top right', my: 'top right' },
              displayTime: 500,
            },
            'success',
          );
          this.popupClosed.emit();
        },
        (error) => {
          this.isSaving = false; // ✅ STOP loading
          console.error(error);
          notify('Failed to update Prepayment posting.', 'error', 2000);
        },
      );
    } else {
      this.dataservice.Update_prepayment_data(payload).subscribe(
        (res: any) => {
          this.isSaving = false;
          notify(
            {
              message: 'Prepayment posting updated successfully',
              position: { at: 'top right', my: 'top right' },
              displayTime: 500,
            },
            'success',
          );
          this.popupClosed.emit();
        },
        (error) => {
          this.isSaving = false; // ✅ STOP loading
          console.error(error);
          notify('Failed to update Prepayment posting.', 'error', 2000);
        },
      );
    }
  }
  closePopup() {
    this.popupClosed.emit();
  }

  viewPdf(): void {
    this.isPdfPopupVisible = true;
    this.dataservice
      .select_Prepayment_Posting(this.prepaymentpostingId)
      .subscribe((response: any) => {
        if (response) {
          this.pdfSrc = this.get_pdf(response);
        }
      });
  }

  get_pdf(data: any): SafeResourceUrl {
    const doc = new jsPDF('p', 'mm', 'a4');

    // ===========================
    //  RETURN PDF
    // ===========================
    const blob = doc.output('blob');
    const url = URL.createObjectURL(blob);
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  getButtonText(): string {
    if (this.status == 'Editscreen') {
      return 'Update';
    } else if (this.status == 'verifyscreen') {
      if (!this.approveValue && this.selectedStatus == 'Open') {
        return 'Verify';

      } else {
        return 'Approve';

      }
    }
    else {
      return 'Approsve';
    }
  }
}
