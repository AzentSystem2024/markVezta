import { Component, OnInit } from '@angular/core';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-packing-add-form',
  templateUrl: './packing-add-form.component.html',
  styleUrls: ['./packing-add-form.component.scss']
})
export class PackingAddFormComponent implements OnInit {

  constructor(private dataservice:DataService){}

  formPackingData = {
    DESCRIPTION: '',
    NO_OF_UNITS: ''
  };
  newPacking=this.formPackingData;

  getNewPackingData = () => ({ ...this.newPacking });

  ngOnInit(): void {
    
  }

}
