import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-item-property4-form',
  templateUrl: './item-property4-form.component.html',
  styleUrls: ['./item-property4-form.component.scss'],
})
export class ItemProperty4FormComponent {
  @Input() EditingResponseData: any;
  formItemProperty4Data = {
    CODE: '',
    DESCRIPTION: '',
    COMPANY_ID: '1',
  };

  isEditing: boolean = false;
  newItemProperty4 = this.formItemProperty4Data;

  getNewItemProperty4Data = () => ({ ...this.newItemProperty4 });

  ngOnInit() {
    this.isEditDataAvailable();
  }

  isEditDataAvailable() {
    if (!this.EditingResponseData) return;

    const data = this.EditingResponseData;

    this.formItemProperty4Data = {
      CODE: this.EditingResponseData.CODE,
      DESCRIPTION: this.EditingResponseData.DESCRIPTION,
      COMPANY_ID: '1',
    };
  }
}
