import { Component, OnInit, ViewChild } from '@angular/core';
import { DxValidationGroupComponent } from 'devextreme-angular';
import { DataService } from 'src/app/services';
@Component({
  selector: 'app-salesman-form',
  templateUrl: './salesman-form.component.html',
  styleUrls: ['./salesman-form.component.scss'],
})
export class SalesmanFormComponent implements OnInit {
  @ViewChild(DxValidationGroupComponent)
  validationGroup!: DxValidationGroupComponent;
  genderOptions: { text: string; value: boolean }[] = [
    { text: 'Male', value: true },
    { text: 'Female', value: false },
  ];

  gender: boolean = true;

  dob: Date = new Date();
  doj: Date = new Date();

  StoreDropdownData: any[] = [];

  formSalesmanData = {
    EMP_CODE: '',
    EMP_NAME: '',
    DOB: this.dob,
    DOJ: this.doj,
    IS_MALE: true,
    STORE_ID: '',
    ADDRESS1: '',
    ADDRESS2: '',
    ADDRESS3: '',
    CITY: '',
    MOBILE: '',
    EMAIL: '',
    IQAMA_NO: '',
    INCENTIVE_PERCENT: '',
  };
  newSalesman = this.formSalesmanData;
  constructor(private service: DataService) {}

  getNewSalesmanData = () => ({ ...this.newSalesman });

  getStoreDropDown() {
    const dropdownstore = 'STORE';
    this.service.getDropdownData(dropdownstore).subscribe((data: any) => {
      this.StoreDropdownData = data;
    });
  }

  ngOnInit(): void {
    this.getStoreDropDown();
  }

  onValueChangedGender(event: any) {
    this.formSalesmanData.IS_MALE = event.value.value;
  }

  keyPressNumbers(event: any) {
    var charCode = event.which ? event.which : event.keyCode;
    var inputElement = event.target as HTMLInputElement;

    // Only Numbers 0-9
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    } else if (inputElement.value.length === 0 && charCode === 48) {
      // Check if first character is '0'
      event.preventDefault();
      return false;
    } else {
      return true;
    }
  }
}
