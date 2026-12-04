import {
    Component,
    Input,
    OnChanges,
    SimpleChanges
} from '@angular/core';
@Component({
  selector: 'app-item-property2-form',
  templateUrl: './item-property2-form.component.html',
  styleUrls: ['./item-property2-form.component.scss'],
})
export class ItemProperty2FormComponent implements OnChanges {
  @Input() companyId!: number;

  formItemProperty2Data = {
    CODE: '',
    DESCRIPTION: '',
    COMPANY_ID: 0,
  };

  newItemProperty2 = this.formItemProperty2Data;

  getNewItemProperty2Data = () => ({ ...this.newItemProperty2 });

  ngOnChanges(changes: SimpleChanges) {
    if (changes['companyId']?.currentValue) {
      this.formItemProperty2Data.COMPANY_ID = changes['companyId'].currentValue;
    }
  }
}
