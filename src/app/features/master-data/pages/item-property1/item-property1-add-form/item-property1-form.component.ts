import { Component, Input, OnChanges, OnInit } from '@angular/core';
@Component({
  selector: 'app-item-property1-form',
  templateUrl: './item-property1-form.component.html',
  styleUrls: ['./item-property1-form.component.scss'],
})
export class ItemProperty1FormComponent implements OnInit, OnChanges {
    @Input() companyId!: number;
  @Input() EditingResponseData;

  formItemProperty1Data = {
    CODE: '',
    DESCRIPTION: '',
    COMPANY_ID: 0,
  };
  newItemProperty1 = this.formItemProperty1Data;
  isEditItemProperty1PopupOpened: boolean = false;
  isEditing: boolean = false;
  HSN_CODE: any;
  companyID: any;
  companyStateID: any;
  GST_PERC: any;
  selected_Company_id: any;
  poData: any;
  getNewItemProperty1Data = () => ({ ...this.newItemProperty1 });

  ngOnInit() {
    this.sessionDetails();
  }
  ngOnChanges() {
    if (this.companyId) {
      this.formItemProperty1Data.COMPANY_ID = this.companyId;
    }
  }
  sessionDetails() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');
    this.HSN_CODE = sessionData.GeneralSettings.HSN_CODE;
    this.companyID = sessionData.SELECTED_COMPANY.COMPANY_ID;
    this.companyStateID = sessionData.SELECTED_COMPANY.STATE_ID;
    this.GST_PERC = sessionData.GeneralSettings.GST_PERC;

    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;
    // THIS IS THE MISSING LINK
    this.poData.COMPANY_ID = this.companyID;
    this.poData.USER_ID = sessionData.USER_ID;
  }
}
