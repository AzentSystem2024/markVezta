import { Component } from '@angular/core';
@Component({
  selector: 'app-item-property5-form',
  templateUrl: './item-property5-form.component.html',
  styleUrls: ['./item-property5-form.component.scss']
})
export class ItemProperty5FormComponent {
  
  formItemProperty5Data = {
    CODE: '',
    DESCRIPTION: '',
    COMPANY_ID: '1'
  };
  newItemProperty5=this.formItemProperty5Data;

  getNewItemProperty5Data = () => ({ ...this.newItemProperty5 });

}
