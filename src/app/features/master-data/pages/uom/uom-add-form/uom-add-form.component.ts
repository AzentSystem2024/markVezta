import {
    Component,
    ViewChild
} from '@angular/core';
import { DxValidationGroupComponent } from 'devextreme-angular';
import { DataService } from 'src/app/services/index';

@Component({
  selector: 'app-uom-add-form',
  templateUrl: './uom-add-form.component.html',
  styleUrls: ['./uom-add-form.component.scss']
})
export class UomAddFormComponent {
  @ViewChild(DxValidationGroupComponent) validationGroup!: DxValidationGroupComponent;

  formUOMData = {
    UOM:''
  }
  newUOM=this.formUOMData
  constructor(private service:DataService){}
  getNewUomData= () => ({ ...this.newUOM });



}
