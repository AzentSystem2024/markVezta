import {
  Component,
  OnInit,
  ViewChild,
} from '@angular/core';
import { DxValidationGroupComponent } from 'devextreme-angular';
import { DataService } from 'src/app/services/index';

@Component({
  selector: 'app-uom-add-form',
  templateUrl: './uom-add-form.component.html',
  styleUrls: ['./uom-add-form.component.scss']
})
export class UomAddFormComponent implements OnInit {
  @ViewChild(DxValidationGroupComponent) validationGroup: DxValidationGroupComponent;

  formUOMData = {
    UOM:''
  }

  constructor(private service:DataService){}
  newUOM=this.formUOMData

  getNewUomData= () => ({ ...this.newUOM });

  ngOnInit() {
    
  }

}
