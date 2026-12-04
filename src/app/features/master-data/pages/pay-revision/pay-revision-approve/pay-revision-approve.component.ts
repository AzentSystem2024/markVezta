import {
    Component,
    EventEmitter,
    Input, OnChanges, OnInit, Output,
    SimpleChanges
} from '@angular/core';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-pay-revision-approve',
  templateUrl: './pay-revision-approve.component.html',
  styleUrls: ['./pay-revision-approve.component.scss'],
})
export class PayRevisionApproveComponent implements OnInit, OnChanges {
  @Output() popupClosed = new EventEmitter<void>();
  @Input() revisionData: any;
  verifyPayRevisionPopupOpened = false;
  increasedByPercent: any;
  showFilterRow = true;
  salaryHead: any;
  salaryDetails: any;
  employeeList: any;
  employee: any;
  employeeSalaryDetails: any = {};
  revisionFormData: any = {
    ID: '',
    EMP_ID: '',
    REV_DATE: null,
    EFFECT_DATE: null,
    USER_ID: '',
    REMARKS: '',
    REV_DETAIL: [
      {
        HEAD_ID: '',
        PRESENT_AMOUNT: '',
        REVISED_AMOUNT: '',
      },
    ],
  };
  empId: any;
  revisionGridData: any[] = [];
  isLoading!: boolean;
  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.getSalaryHead();
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['revisionData'] && changes['revisionData'].currentValue) {
      // Deep copy to avoid reference issues
      this.revisionFormData = {
        ...this.revisionFormData,
        ...changes['revisionData'].currentValue,
      };

      // If REV_DETAIL needs to be replaced entirely
      if (changes['revisionData'].currentValue.REV_DETAIL) {
        this.revisionGridData = this.revisionFormData.REV_DETAIL.map(
          (item: any) => ({
            code: item.HEAD_ID,
            description: item.HEAD_NAME,
            presentAmount: item.PRESENT_AMOUNT,
            newAmount: item.REVISED_AMOUNT,
          }),
        );
      }
    }
  }

  getSalaryRevisionList() {
    this.dataService.getSalaryRevisionLog().subscribe((response: any) => {
      this.employeeList = response.data.reverse();
    });
  }

  getSalaryHead() {
    this.dataService.getDropdownData('SALARY_HEAD').subscribe((data) => {
      this.salaryHead = data;
    });
  }

  onEmployeeSelect(event: any): void {
    this.empId = event.value;
    if (this.empId) {
      this.dataService.getSalaryDetails(this.empId).subscribe((response) => {
        if (response?.data?.length > 0) {
          this.employeeSalaryDetails = response.data[0]; // Get the first object
          this.salaryDetails = this.employeeSalaryDetails.SALARY_HEAD.map(
            (item: any) => ({
              code: item.CODE,
              description: item.DESCRIPTION,
              presentAmount: Number(item.PRESENT_AMOUNT),
            }),
          );
        }
      });
    }
  }

  onApprove(): void {
    // Log final payload before sending
    this.revisionFormData.REV_DETAIL = this.revisionFormData.REV_DETAIL.map(
      (item: any, index: any) => ({
        ...item,
        REVISED_AMOUNT:
          this.revisionGridData[index]?.newAmount ?? item.REVISED_AMOUNT,
      }),
    );
    // Make the API call
    this.dataService.approveSalaryRevision(this.revisionFormData).subscribe(
      (response) => {
        if (response) {
          notify(
            {
              message: 'Salary Revised Successfully',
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
        // To close the popup
      },
      (error) => {
        alert('Failed to update pay revision.');
      },
    );
  }

  handleEditClose() {
    this.popupClosed.emit();
  }

  onIncreaseChange(event: any): void {
    const percent = event.value; // Use event.value directly
    if (this.revisionGridData && percent != null) {
      this.revisionGridData = this.revisionGridData.map((item: any) => {
        const present = item.presentAmount || 0;
        item.newAmount = +(present + (present * percent) / 100).toFixed(2);
        return item;
      });
    }
  }

  onCancel() {}

  onEditorPreparing(e: any) {
    if (e.dataField === 'newAmount' && e.parentType === 'dataRow') {
      setTimeout(() => {
        const inputElement = e.editorElement.querySelector('input');
        if (inputElement) {
          inputElement.classList.add('fixed-editor-height');
        }
      });
    }
  }
}
