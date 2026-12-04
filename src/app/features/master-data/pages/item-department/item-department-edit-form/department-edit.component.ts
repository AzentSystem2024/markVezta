import {
    Component,
    EventEmitter,
    Input, OnChanges, Output,
    SimpleChanges,
    ViewChild
} from '@angular/core';
import { DxValidationGroupComponent } from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services/index';

@Component({
  selector: 'app-department-edit',
  templateUrl: './department-edit.component.html',
  styleUrls: ['./department-edit.component.scss'],
})
export class DepartmentEditComponent implements OnChanges {
  @ViewChild('departmentValidationGroup', { static: false })
  validationGroup!: DxValidationGroupComponent;
  @Output() formClosed = new EventEmitter<void>();
  @Input() selectedDepartment: any;
  COMPANY_ID: any;
  COMPANY_NAME: any;
  sessionData: any;
  isEditDepartmentPopupOpened: boolean = false;

  formDepartmentData = {
    ID: '',
    CODE: '',
    DEPT_NAME: '',
    COMPANY_ID: '',
    COMPANY_NAME: '',
  };
  editDepartment = this.formDepartmentData;
  department: any = [];
  constructor(private dataservice: DataService) {
    this.sesstion_Details();
    this.showDepartment();
  }

  getNewDepartmentData = () => ({ ...this.editDepartment });

  validateDepartmentCode = (e: any): boolean => {
    const value = (e.value || '').trim().toLowerCase();

    if (!value || !this.department?.length) return true;

    const currentId = this.formDepartmentData?.ID; //  current editing ID

    return !this.department.some((item: any) => {
      const code = (item.CODE || '').trim().toLowerCase();

      return code === value && item.ID !== currentId; //  ignore same record
    });
};

validateDepartmentName = (e: any): boolean => {
    const value = (e.value || '').trim().toLowerCase();

    if (!value || !this.department?.length) return true;

    const currentId = this.formDepartmentData?.ID; //  current editing ID

    return !this.department.some((item: any) => {
      const name = (item.DEPT_NAME || '').trim().toLowerCase();

      return name === value && item.ID !== currentId; //  ignore same record
    });
};
  showDepartment() {
    const payload = {
      COMPANY_ID: this.COMPANY_ID,
    };

    this.dataservice.getDepartmentData(payload).subscribe((response) => {
      this.department = response;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['selectedDepartment'] &&
      changes['selectedDepartment'].currentValue
    ) {
      const data = changes['selectedDepartment'].currentValue;
      this.formDepartmentData = data;
    }
  }

  cancel() {
    this.formClosed.emit();

    this.isEditDepartmentPopupOpened = false;
  }

  //         ID : this.formDepartmentData.ID ,
  //         CODE : this.formDepartmentData.CODE,
  //         DEPT_NAME : this.formDepartmentData.DEPT_NAME,
  //         COMPANY_ID : "1",
  //         COMPANY_NAME : this.COMPANY_NAME

  //           // Check for duplicates in CategoryList
  //   // (item: any) => item.CODE === commonDetails.code

  //   // (item: any) => item.DESCRIPTION === commonDetails.category
  //         (item: any) =>

  //       message: 'Both Code and Department already exist',
  //       position: { at: 'top right', my: 'top right' },
  //       displayTime: 1000,
  //     },
  //     'error'
  //       message: 'This Code already exists',
  //       position: { at: 'top right', my: 'top right' },
  //       displayTime: 1000,
  //     },
  //     'error'
  //       message: 'This Description already exists',
  //       position: { at: 'top right', my: 'top right' },
  //       displayTime: 1000,
  //     },
  //     'error'

  //           // this.isEditDepartmentPopupOpened = false

  UpdateDepartment() {
    const result = this.validationGroup.instance.validate();
    if (!result.isValid) {
      return;
    }

    this.showDepartment();
    const payload = {
      ID: this.formDepartmentData.ID,
      CODE: this.formDepartmentData.CODE,
      DEPT_NAME: this.formDepartmentData.DEPT_NAME,
      COMPANY_ID: this.COMPANY_ID,
      COMPANY_NAME: this.COMPANY_NAME,
    };

    // Exclude the current record (by ID) from duplicate check
    const isCodeDuplicate = this.department.some(
      (item: any) =>
        item.ID !== payload.ID &&
        item.CODE?.toLowerCase().trim() === payload.CODE?.toLowerCase().trim(),
    );

    const isDescriptionDuplicate = this.department.some(
      (item: any) =>
        item.ID !== payload.ID &&
        item.DEPT_NAME?.toLowerCase().trim() ===
          payload.DEPT_NAME?.toLowerCase().trim(),
    );

    if (isCodeDuplicate && isDescriptionDuplicate) {
      notify(
        {
          message: 'Both Code and Department already exist',
          position: { at: 'top right', my: 'top right' },
          displayTime: 1000,
        },
        'error',
      );
      return;
    } else if (isCodeDuplicate) {
      notify(
        {
          message: 'This Code already exists',
          position: { at: 'top right', my: 'top right' },
          displayTime: 1000,
        },
        'error',
      );
      return;
    } else if (isDescriptionDuplicate) {
      notify(
        {
          message: 'This Description already exists',
          position: { at: 'top right', my: 'top right' },
          displayTime: 1000,
        },
        'error',
      );
      return;
    }

    // Update API call
    this.dataservice.UpdateDepartment(payload).subscribe((res) => {
      this.formClosed.emit();
      notify(
        {
          message: 'Department Updated successfully',
          position: { at: 'top right', my: 'top right' },
          displayTime: 1000,
        },
        'success',
      );
    });
  }

  sesstion_Details() {
    this.sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');

    this.COMPANY_ID = String(this.sessionData.SELECTED_COMPANY.COMPANY_ID);

    this.COMPANY_NAME = this.sessionData.SELECTED_COMPANY.COMPANY_NAME;

  }

  keyPressCode(event: any) {
    const charCode = event.which ? event.which : event.keyCode;

    if (
      (charCode >= 65 && charCode <= 90) || // A-Z
      (charCode >= 97 && charCode <= 122) || // a-z
      (charCode >= 48 && charCode <= 57)
    ) {
      // 0-9
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }
  keyPressDepartment(event: any) {
    var charCode = event.which ? event.which : event.keyCode;
    var inputValue = event.target.value;

    // Disallow white space at the start
    if (inputValue.length === 0 && charCode === 32) {
      event.preventDefault();
      return false;
    }
    // Disallow Numbers 0-9 and Special Characters
    if (
      (charCode >= 48 && charCode <= 57) ||
      (charCode >= 33 && charCode <= 47) ||
      (charCode >= 58 && charCode <= 64) ||
      (charCode >= 91 && charCode <= 96) ||
      (charCode >= 123 && charCode <= 126)
    ) {
      event.preventDefault();
      return false;
    } else {
      return true;
    }
  }

}
