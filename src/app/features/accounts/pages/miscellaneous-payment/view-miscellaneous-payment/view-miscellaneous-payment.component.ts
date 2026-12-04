import {
    Component,
    EventEmitter,
    Input, OnChanges, OnInit, Output,
    SimpleChanges
} from '@angular/core';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-view-miscellaneous-payment',
  templateUrl: './view-miscellaneous-payment.component.html',
  styleUrls: ['./view-miscellaneous-payment.component.scss'],
})
export class ViewMiscellaneousPaymentComponent implements OnInit, OnChanges {
  @Output() popupClosed = new EventEmitter<void>();
  @Input() miscellaneousData: any;
  miscFormData: any = {
    ID: '',
    DOC_NO: '',
    USER_ID: '',
    STORE_ID: '',
    EMP_ID: '',
    DOC_DATE: null,
    DESCRIPTION: '',
    AC_HEAD_ID: '',
    AMOUNT: '',
    NARRATION: '',
  };
  employee: any;
  salaryHead: any;
  paymentDetails: any;
  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.getEmployeeDropdown();
    this.getSalaryHead();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (
      changes['miscellaneousData'] &&
      changes['miscellaneousData'].currentValue
    ) {
      const data = changes['miscellaneousData'].currentValue;
      // Deep copy to avoid reference issues
      this.miscFormData = {
        ...this.miscFormData,
        ...changes['miscellaneousData'].currentValue,
      };
      if (data.TRANS_ID) {
        this.getPaymentDetails({ TRANS_ID: data.TRANS_ID });
      }
    }
  }

  getPaymentDetails(payload: { TRANS_ID: number }) {
    this.dataService.getPaymentDetails(payload).subscribe({
      next: (response) => {
        this.paymentDetails = response;
        // Do something with the payment details
      },
      error: (err) => {
        console.error('Failed to fetch payment details', err);
      },
    });
  }

  getEmployeeDropdown() {
    this.dataService.getDropdownData('EMPLOYEE').subscribe((response: any) => {
      this.employee = response;
    });
  }

  getSalaryHead() {
    this.dataService
      .getDropdownData('SALARY_HEAD')
      .subscribe((response: any) => {
        this.salaryHead = response;
      });
  }

  onEmployeeSelected(event: any) {
    const selected = this.employee.find((e: any) => e.ID === event.value);
    this.miscFormData.EMP_NAME = selected?.DESCRIPTION || '';
  }

  onSalaryHeadSelected(event: any) {
    const selected = this.salaryHead.find((e: any) => e.ID === event.value);
    this.miscFormData.AC_HEAD_ID = selected?.ID || '';
  }

  onSave() {
    this.dataService
      .verifyMiscellaneousData(this.miscFormData)
      .subscribe((response: any) => {
        if (response) {
          notify(
            {
              message: 'Miscellaneous Payment Added Successfully',
              position: { at: 'top center', my: 'top center' },
            },
            'success',
          );
          this.popupClosed.emit();
        } else {
          notify(
            {
              message: 'Your Data Not updated',
              position: { at: 'top right', my: 'top right' },
            },
            'error',
          );
        }
      });
  }

  handleClose() {
    this.popupClosed.emit();
  }

  //   popupWin?.document.write(`
  //     <html>
  //       <head>
  //         <title>Print Form</title>
  //         <style>
  //         </style>
  //       </head>
  //       <body onload="window.print(); window.close();">
  //       </body>
  //     </html>

  viewPdf(): void {}
}
