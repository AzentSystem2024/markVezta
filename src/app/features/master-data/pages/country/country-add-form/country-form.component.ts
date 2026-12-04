import { Component } from '@angular/core';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-country-form',
  templateUrl: './country-form.component.html',
  styleUrls: ['./country-form.component.scss'],
})
export class CountryFormComponent {
  country: any;
  isEditing!: boolean;
  formCountryData = {
    CODE: '',
    COUNTRY_NAME: '',

    COMPANY_ID: 0,
  };
  userID: any;
  companyID: any;
  finID: any;

  newCountry = this.formCountryData;

  constructor(dataservice: DataService) {
    dataservice.getCountryData().subscribe((response) => {
      this.country = response;
    });
  }

  getNewCountryData = () => ({
    ...this.newCountry,
    COMPANY_ID: this.companyID,
  });

  

  validateCountryCode = (e: any): boolean => {
    const value = (e.value || '').trim();

    if (!value || !this.country?.length) return true;

    return !this.country.some((item: any) => {
      return (item.CODE || '').trim() === value;
    });
  };

  validateCountryName = (e: any): boolean => {
    const value = (e.value || '').trim();

    if (!value || !this.country?.length) return true;

    return !this.country.some((item: any) => {
      return (item.COUNTRY_NAME || '').trim() === value;
    });
  };

  session_Data() {
    const menuResponse = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    this.userID = menuResponse.USER_ID;
    this.finID = menuResponse.FINANCIAL_YEARS[0].FIN_ID;
    this.companyID = menuResponse.Companies[0].COMPANY_ID;
  }

  keyPressNumbers(event: any) {
    var charCode = event.which ? event.which : event.keyCode;
    // Only Numbers 0-9
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    } else {
      return true;
    }
  }
  keyPressCountry(event: any) {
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
  checkCountryCode(e: any) {
    return new Promise((resolve, reject) => {
      const codeExists = this.country.some(
        (country: any) => country.CODE === e.value,
      );
      if (codeExists) {
        resolve(false); // Validation failed
      } else {
        resolve(true); // Validation passed
      }
    });
  }

  onCodeChange(e: any) {
    let value = e.value || '';

    if (value && !value.startsWith('+')) {
      value = '+' + value;
    }

    this.newCountry.CODE = value.replace(/[^0-9+]/g, '');
  }
}
