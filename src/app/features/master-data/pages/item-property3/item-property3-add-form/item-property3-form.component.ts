import {
    Component,
    Input, OnChanges, SimpleChanges
} from '@angular/core';
@Component({
  selector: 'app-item-property3-form',
  templateUrl: './item-property3-form.component.html',
  styleUrls: ['./item-property3-form.component.scss']
})
export class ItemProperty3FormComponent implements OnChanges {
@Input() companyId!: number;

  formItemProperty3Data = {
    CODE: '',
    DESCRIPTION: '',
    COMPANY_ID: 0
  };
  newItemProperty3=this.formItemProperty3Data;

  getNewItemProperty3Data = () => ({ ...this.newItemProperty3 });

  ngOnChanges(changes: SimpleChanges) {
      if (changes['companyId']?.currentValue) {
        this.formItemProperty3Data.COMPANY_ID = changes['companyId'].currentValue;
      }
    }

}
