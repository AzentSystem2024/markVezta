import { Component, OnInit } from '@angular/core';
import { DataService } from 'src/app/services/index';

@Component({
  selector: 'app-state-form',
  templateUrl: './state-form.component.html',
  styleUrls: ['./state-form.component.scss'],
})
export class StateFormComponent implements OnInit {
  isAddStatePopupOpened: boolean = false;
  CountryDropdownData: any;
  formStateData = {
    STATE_CODE: '',
    STATE_NAME: '',
    COUNTRY_ID: '',
  };
  appType: any;
  sessionData: any;
  constructor(private service: DataService) { }
  newState = this.formStateData;

  getNewStateData = () => ({ ...this.newState });

  getCountryDropDown() {
    this.service.getCountryData().subscribe((data: any) => {
      this.CountryDropdownData = data;
    });
  }
  ngOnInit(): void {
    this.getCountryDropDown();
    this.sessionData_tax();
  }

  sessionData_tax() {
    // [caption]="(selected_vat_id == sessionData.VAT_ID && sessionData.VAT_ID == 2) ? ' VAT Amount' : ' GST Amount'"
    this.sessionData = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    const config = this.sessionData?.Configuration;
    const parsedConfig = typeof config === 'string' ? JSON.parse(config) : config;
    this.appType = parsedConfig?.[0]?.APP_TYPE;
  }
  resetStateForm() {
    this.newState = {
      STATE_CODE: '',
      STATE_NAME: '',
      COUNTRY_ID: '',
    };
  }

}
