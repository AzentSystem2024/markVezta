import { Component, OnInit } from '@angular/core';
import { DataService } from 'src/app/services/index';
@Component({
  selector: 'app-subcategory-form',
  templateUrl: './subcategory-form.component.html',
  styleUrls: ['./subcategory-form.component.scss'],
})
export class SubcategoryFormComponent implements OnInit {
  departmetDropdownData: any;
  subcategoryData = {
    CODE: '',
    SUBCAT_NAME: '',
    CAT_ID: '',
    DEPT_ID: 0,
    DEPT_NAME: '',
    CAT_NAME: '',
  };

  categories: any = [];
  public newSubCategory = this.subcategoryData;
  selected_Company_id: any;
  constructor(private dataService: DataService) {}

  getNewSubcategoryData = () => ({ ...this.newSubCategory });

  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');
    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;
  }

  ngOnInit() {
    this.sesstion_Details();
    this.getDepartmentDropDown();
    this.getCategoryDropDown();
    this.getDepartmentData();
  }

  getCategoryDropDown() {
    const dropdownCategory = 'ITEMCATEGORY';
    const payload = {
      COMPANY_ID: this.selected_Company_id,
      NAME: dropdownCategory,
    };
    this.dataService.getDropdownData(payload).subscribe((data: any) => {
      this.categories = data;
    });
  }

  getDepartmentDropDown() {
    const dropdowndepartment = 'DEPARTMENT';
    const payload = {
      COMPANY_ID: this.selected_Company_id,
      NAME: dropdowndepartment,
    };
    this.dataService.getDropdownData(payload).subscribe((data: any) => {
      this.departmetDropdownData = data;
    });
  }

  getDepartmentData() {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataService.getDepartmentData(payload).subscribe(() => {});
  }
}
