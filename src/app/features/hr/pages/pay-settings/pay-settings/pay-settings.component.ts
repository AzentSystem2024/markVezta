import { Component, OnInit, ViewChild } from '@angular/core';
import {
    FormBuilder,
    FormGroup, Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import {
    DxDataGridComponent
} from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-pay-settings',
  templateUrl: './pay-settings.component.html',
  styleUrls: ['./pay-settings.component.scss'] })
export class PaySettingsComponent implements OnInit {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;
  formsource: FormGroup;
  Ledger: any;
  isLoading: boolean = false;
  PaySettings: any = {
    COMPANY_ID: 0,
    DAILY_HOURS: 0,
    MAX_OT_MTS: 0,
    NORMAL_OT_RATE: 0,
    HOLIDAY_OT_RATE: 0,
    LEAVE_SAL_DAYS: 0,
    UQ_LABOUR_ID: '',
    BANK_AC_NO: '',
    BANK_CODE: '',
    SAL_EXPENSE_HEAD_ID: 0,
    SAL_PAYABLE_HEAD_ID: 0,
    LS_EXPENSE_HEAD_ID: 0,
    LS_PAYABLE_HEAD_ID: 0,
    EOS_EXPENSE_HEAD_ID: 0,
    EOS_PAYABLE_HEAD_ID: 0
  }
  selected_Company_id: any;
  canAdd = false;
  canEdit = false;
  canView = false;
  canDelete = false;
  canApprove = false;
  canPrint = false;

  formData = {};

  showFilterRow: boolean = true;
  currentFilter: string = 'auto';

  constructor(
    private fb: FormBuilder,
    private dataservice: DataService,
    private router: Router,

  ) {
    this.formsource = this.fb.group({
      DAILY_HOURS: ['', Validators.required],
      BANK_AC_NO: ['', Validators.required],
      BANK_CODE: ['', Validators.required],
      EOS_EXPENSE_HEAD_ID: ['', Validators.required],
      EOS_PAYABLE_HEAD_ID: ['', Validators.required],
      HOLIDAY_OT_RATE: ['', Validators.required],
      LEAVE_SAL_DAYS: ['', Validators.required],
      LS_EXPENSE_HEAD_ID: ['', Validators.required],
      LS_PAYABLE_HEAD_ID: ['', Validators.required],
      MAX_OT_MTS: ['', Validators.required],
      NORMAL_OT_RATE: ['', Validators.required],
      SAL_EXPENSE_HEAD_ID: ['', Validators.required],
      SAL_PAYABLE_HEAD_ID: ['', Validators.required],
      UQ_LABOUR_ID: ['', Validators.required] });
    this.sesstion_Details();
    this.get_PaySettingsList();
    this.get_DropDown_List();

  }

  refresh = () => {
    this.dataGrid.instance.refresh();
  };
  ngOnInit() {
    const currentUrl = this.router.url;
    const menuResponse = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    const menuGroups = menuResponse.MenuGroups || [];
    const packingRights = menuGroups
      .flatMap((group: any) => group.Menus)
      .find((menu: any) => menu.Path === currentUrl);

    if (packingRights) {
      this.canAdd = packingRights.CanAdd;
      this.canEdit = packingRights.CanEdit;
      this.canDelete = packingRights.CanDelete;
      this.canPrint = packingRights.CanPrint;
      this.canView = packingRights.canView;
      this.canApprove = packingRights.CanApprove;
    }
  }

  //===============get Dropdown List=======================
  get_DropDown_List() {
    const payload = {
      NAME: 'ACCOUNT_HEAD'
    }
    this.dataservice.get_Ledger_Api(payload).subscribe((response: any) => {
      this.Ledger = response;
    });
  }

  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');

    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;
  }
  //===================get data list========================
  get_PaySettingsList() {
    const payload = {
      COMPANY_ID: this.selected_Company_id
    }
    this.isLoading = true;
    this.dataservice.get_PaySettingsList(payload).subscribe((res: any) => {
      this.PaySettings = res.data;
    });
  }

  editData() {

    const payload = {
      ...this.PaySettings,
      COMPANY_ID: this.selected_Company_id,

      SAL_EXPENSE_HEAD_ID: this.PaySettings.SAL_EXPENSE_HEAD_ID || 0,
      SAL_PAYABLE_HEAD_ID: this.PaySettings.SAL_PAYABLE_HEAD_ID || 0,
      LS_EXPENSE_HEAD_ID: this.PaySettings.LS_EXPENSE_HEAD_ID || 0,
      LS_PAYABLE_HEAD_ID: this.PaySettings.LS_PAYABLE_HEAD_ID || 0,
      EOS_EXPENSE_HEAD_ID: this.PaySettings.EOS_EXPENSE_HEAD_ID || 0,
      EOS_PAYABLE_HEAD_ID: this.PaySettings.EOS_PAYABLE_HEAD_ID || 0
    };
    this.dataservice
      .Update_PaySettings_Api(
        payload
      )
      .subscribe({
        next: (res: any) => {

          notify(
            {
              message: res.message,
              position: { at: 'top right', my: 'top right' } },
            'success'
          );
          this.get_PaySettingsList();
        },
        error: (err) => {
          console.error(err);
        }
      });
  }
}
