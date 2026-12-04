import {
    Component,
    EventEmitter,
    Input, OnChanges, OnInit, Output,
    SimpleChanges
} from '@angular/core';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services/index';

@Component({
  selector: 'app-uom-edit',
  templateUrl: './uom-edit.component.html',
  styleUrls: ['./uom-edit.component.scss'],
})
export class UomEditComponent implements OnChanges, OnInit {
  @Input() selectedData: any;
  @Output() formClosed = new EventEmitter<void>();

  formUomData = {
    UOM: '',
    ID: '',
  };
  uomList: any;
  selected_Company_id: any;

  constructor(private service: DataService) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedData'] && changes['selectedData'].currentValue) {
      const data = changes['selectedData'].currentValue;
      this.formUomData = data;
    }
  }

  ngOnInit(): void {
    this.sesstion_Details();
    this.listUom();
  }

  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');
    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;
  }

  listUom() {
    const payload = {
      // COMPANY_ID : this.selected_Company_id
    };
    this.service.getUomList(payload).subscribe(
      (data) => {
        this.uomList = data;
      },
      (error) => {
        console.error('Error in fetching UOM', error);
      },
    );
  }

  cancel() {
    this.formClosed.emit();
  }

  onRowUpdating() {
    const id = this.formUomData.ID;
    const uom = this.formUomData.UOM;

    const isDuplicate = this.uomList?.some(
      (item: any) =>
        item.UOM?.trim().toLowerCase() === uom?.toLowerCase() && item.ID !== id,
    );

    if (isDuplicate) {
      notify(
        {
          message: 'UOM already exists',
          position: { at: 'top right', my: 'top right' },
        },
        'warning',
      );
      return; //  STOP UPDATE
    }

    this.service.updateUom(id, uom).subscribe((data: any) => {
      if (data) {
        notify(
          {
            message: 'State updated Successfully',
            position: { at: 'top right', my: 'top right' },
          },
          'success',
        );
        this.listUom();
        this.formClosed.emit();
      } else {
        notify(
          {
            message: 'Your Data Not Saved',
            position: { at: 'top right', my: 'top right' },
          },
          'error',
        );
      }
    });
  }
}
