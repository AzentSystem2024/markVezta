import { Component } from '@angular/core';
import { DataService } from 'src/app/services/index';
@Component({
  selector: 'app-subcategory-form',
  templateUrl: './subcategory-form.component.html',
  styleUrls: ['./subcategory-form.component.scss'],
})
export class SubcategoryFormComponent {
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
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData'));
    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;
  }

  ngOnInit() {
    this.sesstion_Details();
    this.getDepartmentDropDown();
    this.getCategoryDropDown();
    this.getDepartmentData();
  }

  // getCategoryDropdown(){

  //   this.dataService.getCategoryData().subscribe((response:any) => {
  //     this.categories = response
  //   })
  // }

  getCategoryDropDown() {
    const dropdownCategory = 'ITEMCATEGORY';
    const payload = {
      COMPANY_ID: this.selected_Company_id,
      NAME: dropdownCategory,
    };
    this.dataService.getDropdownData(payload).subscribe((data: any) => {
      // this.categoryList = data;
      this.categories = data;
      // this.refresh();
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
    let departmentdata = [];
    const payload = {
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataService.getDepartmentData(payload).subscribe((data: any) => {
      departmentdata = data;
      let departmentNames = departmentdata.map((department) => {
        return {
          ID: department.ID,
          DESCRIPTION: department.DEPT_NAME,
        };
      });
    });
  }
}
