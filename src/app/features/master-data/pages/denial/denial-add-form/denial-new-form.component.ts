import { Component } from '@angular/core';
import { DataService } from 'src/app/services';
import { getSizeQualifier } from 'src/app/services/screen.service';
@Component({
  selector: 'denial-new-form',
  templateUrl: './denial-new-form.component.html',
  styleUrls: ['./denial-new-form.component.scss'],
  providers: [DataService],
})
export class DenialNewFormComponent {
  newDenialData = {
    iD: '',
    DenialCode: '',
    Description: '',
    DenialTypeID: '',
    DenialCategoryID: '',
    CATEGORY_NAME: '',
    TYPE_NAME: '',
  };

  newDenial = this.newDenialData;
  Denial_Type_DropDownData: any;
  Denial_Category_DropDownData: any;
  getSizeQualifier = getSizeQualifier;

  constructor(private service: DataService) {
    this.getDenial_DropDown();
  }

  getNewDenialData = () => ({ ...this.newDenial });

  reset_NewDenialFormData() {
    this.newDenial.DenialCode = '';
    this.newDenial.Description = '';
    this.newDenial.DenialTypeID = '';
    this.newDenial.DenialCategoryID = '';
  }
  //=============Get Denial Type Drop dwn Data==============================
  getDenial_DropDown() {
    this.service.Get_GropDown('DENIALTYPE').subscribe((data: any) => {
      this.Denial_Type_DropDownData = data;
    });

    this.service.Get_GropDown('DENIALCATEGORY').subscribe((data: any) => {
      this.Denial_Category_DropDownData = data;
    });
  }

  checkDuplicateDenial = (params: any): Promise<boolean> => {
    const inputValue = params.value?.toLowerCase().trim();

    if (!inputValue) {
      return Promise.resolve(true);
    }
    return new Promise((resolve) => {
      this.service.Get_GropDown('DENIAL').subscribe({
        next: (res: any) => {
          const exists = res?.some(
            (item: any) => item.DESCRIPTION?.toLowerCase().trim() === inputValue
          );
          resolve(!exists);
        },
        error: () => {
          resolve(true);
        },
      });
    });
  };

}
