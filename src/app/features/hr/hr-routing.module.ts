import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { PayrollListComponent } from './pages/payroll/payroll-list/payroll-list.component';
import { EmployeeSalarySettingsComponent } from './pages/employee-salary-settings/employee-salary-settings/employee-salary-settings.component';
import { AdvanceComponent } from './pages/salary-advance/advance/advance.component';
import { ListSalaryPaymentComponent } from './pages/salary-payment/list-salary-payment/list-salary-payment.component';
import { EmployeeComponent } from './pages/employee/employee-list/employee.component';
import { TimesheetListComponent } from './pages/timesheet/timesheet-list/timesheet-list.component';
import { SalaryHeadListComponent } from './pages/salary-head/salary-head-list/salary-head-list.component';
import { PaytimeEntryComponent } from './pages/pay-time-entry/paytime-entry/paytime-entry.component';
import { EOSComponent } from './pages/eos/eos/eos.component';
import { StaffEOSComponent } from './pages/staff-eos/staff-eos/staff-eos.component';
import { EmployeeLeaveComponent } from './pages/employee-leave/employee-leave/employee-leave.component';
import { LeaveSalaryComponent } from './pages/leave-type/leave-type/leave-salary.component';
import { PaySettingsComponent } from './pages/pay-settings/pay-settings/pay-settings.component';

const routes: Routes = [
  {
    path: 'payroll',
    component: PayrollListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'employee-salary-settings',
    component: EmployeeSalarySettingsComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'salary-advance',
    component: AdvanceComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'salary-payment',
    component: ListSalaryPaymentComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'employee',
    component: EmployeeComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'timesheet',
    component: TimesheetListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'salary-head',
    component: SalaryHeadListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'Paytime-entry',
    component: PaytimeEntryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'end-of-service',
    component: EOSComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'staff-end-of-service',
    component: StaffEOSComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'employee-leave',
    component: EmployeeLeaveComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'leave-salary',
    component: LeaveSalaryComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'pay-settings',
    component: PaySettingsComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HrRoutingModule {}
