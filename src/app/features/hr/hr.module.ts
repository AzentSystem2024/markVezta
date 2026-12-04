import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { HrRoutingModule } from './hr-routing.module';

import {
    DxAutocompleteModule, DxButtonModule, DxCheckBoxModule, DxDataGridModule, DxDateBoxModule,
    DxDateRangeBoxModule, DxDropDownBoxModule, DxFileUploaderModule, DxFormModule, DxHtmlEditorModule, DxLoadPanelModule, DxNumberBoxModule, DxPopupModule, DxProgressBarModule, DxRadioGroupModule, DxSelectBoxModule, DxTabPanelModule,
    DxTabsModule, DxTagBoxModule, DxTextAreaModule, DxTextBoxModule, DxToolbarModule, DxValidationGroupModule, DxValidatorModule
} from 'devextreme-angular';
import { FormPopupModule, FormTextboxModule } from 'src/app/components';

import {
    DxiGroupModule, DxiItemModule, DxoEditingModule, DxoFormItemModule, DxoItemModule, DxoLookupModule, DxoSummaryModule
} from 'devextreme-angular/ui/nested';

// masters
import { CustomDatePopupModule } from 'src/app/components/utils/custom-date-popup/custom-date-popup.component';
import { EmployeeLeaveComponent } from './pages/employee-leave/employee-leave/employee-leave.component';
import { EmployeeSalarySettingsAddComponent } from './pages/employee-salary-settings/employee-salary-settings-add/employee-salary-settings-add.component';
import { EmployeeSalarySettingsEditComponent } from './pages/employee-salary-settings/employee-salary-settings-edit/employee-salary-settings-edit.component';
import { EmployeeSalarySettingsComponent } from './pages/employee-salary-settings/employee-salary-settings/employee-salary-settings.component';
import { EmployeeAddFormComponent } from './pages/employee/employee-add-form/employee-add-form.component';
import { EmployeeEditFormComponent } from './pages/employee/employee-edit-form/employee-edit-form.component';
import { EmployeeComponent } from './pages/employee/employee-list/employee.component';
import { EOSComponent } from './pages/eos/eos/eos.component';
import { LeaveSalaryComponent } from './pages/leave-type/leave-type/leave-salary.component';
import { PaySettingsComponent } from './pages/pay-settings/pay-settings/pay-settings.component';
import { PaytimeEntryComponent } from './pages/pay-time-entry/paytime-entry/paytime-entry.component';
import { PayrollAddComponent } from './pages/payroll/payroll-add/payroll-add.component';
import { PayrollApproveComponent } from './pages/payroll/payroll-approve/payroll-approve.component';
import { PayrollEditComponent } from './pages/payroll/payroll-edit/payroll-edit.component';
import { PayrollListComponent } from './pages/payroll/payroll-list/payroll-list.component';
import { PayrollVerifyComponent } from './pages/payroll/payroll-verify/payroll-verify.component';
import { PayrollViewComponent } from './pages/payroll/payroll-view/payroll-view.component';
import { AdvanceComponent } from './pages/salary-advance/advance/advance.component';
import { SalaryHeadAddComponent } from './pages/salary-head/salary-head-add/salary-head-add.component';
import { SalaryHeadEditComponent } from './pages/salary-head/salary-head-edit/salary-head-edit.component';
import { SalaryHeadListComponent } from './pages/salary-head/salary-head-list/salary-head-list.component';
import { AddSalaryPaymentComponent } from './pages/salary-payment/add-salary-payment/add-salary-payment.component';
import { ListSalaryPaymentComponent } from './pages/salary-payment/list-salary-payment/list-salary-payment.component';
import { StaffEOSComponent } from './pages/staff-eos/staff-eos/staff-eos.component';
import { TimesheetAddComponent } from './pages/timesheet/timesheet-add/timesheet-add.component';
import { TimesheetApproveComponent } from './pages/timesheet/timesheet-approve/timesheet-approve.component';
import { TimesheetEditComponent } from './pages/timesheet/timesheet-edit/timesheet-edit.component';
import { TimesheetListComponent } from './pages/timesheet/timesheet-list/timesheet-list.component';
import { TimesheetVerifyComponent } from './pages/timesheet/timesheet-verify/timesheet-verify.component';
import { TimesheetViewComponent } from './pages/timesheet/timesheet-view/timesheet-view.component';

@NgModule({
  declarations: [
    EmployeeAddFormComponent,
    EmployeeEditFormComponent,
    EmployeeComponent,
    EmployeeLeaveComponent,
    EmployeeSalarySettingsComponent,
    EmployeeSalarySettingsAddComponent,
    EmployeeSalarySettingsEditComponent,
    EOSComponent,
    LeaveSalaryComponent,
    PaySettingsComponent,
    PaytimeEntryComponent,

    PayrollListComponent,
    PayrollAddComponent,
    PayrollEditComponent,
    PayrollVerifyComponent,
    PayrollApproveComponent,
    PayrollViewComponent,

    AdvanceComponent,
    SalaryHeadAddComponent,
    SalaryHeadEditComponent,
    SalaryHeadListComponent,
    AddSalaryPaymentComponent,
    ListSalaryPaymentComponent,
    StaffEOSComponent,

    TimesheetListComponent,
    TimesheetAddComponent,
    TimesheetEditComponent,
    TimesheetVerifyComponent,
    TimesheetApproveComponent,
    TimesheetViewComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HrRoutingModule,
    DxSelectBoxModule,
    DxTextAreaModule,
    DxDateBoxModule,
    DxDateRangeBoxModule,
    DxFormModule,
    DxTextBoxModule,
    DxCheckBoxModule,
    DxRadioGroupModule,
    DxFileUploaderModule,
    DxDataGridModule,
    DxButtonModule,
    DxValidatorModule,
    DxProgressBarModule,
    DxPopupModule,
    DxDropDownBoxModule,
    DxToolbarModule,
    DxTabPanelModule,
    DxTabsModule,
    DxNumberBoxModule,
    DxValidationGroupModule,
    DxAutocompleteModule,
    DxTagBoxModule,
    DxLoadPanelModule,
    DxHtmlEditorModule,
    DxoItemModule,
    DxoFormItemModule,
    DxoLookupModule,
    DxiItemModule,
    DxiGroupModule,
    DxoSummaryModule,
    DxoEditingModule,
    FormPopupModule,
    FormTextboxModule,
    CustomDatePopupModule,
  ],
  exports: [
    EmployeeAddFormComponent,
    EmployeeEditFormComponent,
    EmployeeComponent,
    EmployeeLeaveComponent,
    EmployeeSalarySettingsComponent,
    EmployeeSalarySettingsAddComponent,
    EmployeeSalarySettingsEditComponent,
    EOSComponent,
    LeaveSalaryComponent,
    PaySettingsComponent,
    PaytimeEntryComponent,

    PayrollListComponent,
    PayrollAddComponent,
    PayrollEditComponent,
    PayrollVerifyComponent,
    PayrollApproveComponent,
    PayrollViewComponent,

    AdvanceComponent,
    SalaryHeadAddComponent,
    SalaryHeadEditComponent,
    SalaryHeadListComponent,
    AddSalaryPaymentComponent,
    ListSalaryPaymentComponent,
    StaffEOSComponent,

    TimesheetListComponent,
    TimesheetAddComponent,
    TimesheetEditComponent,
    TimesheetVerifyComponent,
    TimesheetApproveComponent,
    TimesheetViewComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HrModule {}
