import {
    Component,
    EventEmitter,
    Input, OnChanges, OnInit, Output,
    SimpleChanges
} from '@angular/core';
import notify from 'devextreme/ui/notify';
import { DataService } from '../../../../../services/index';

@Component({
  selector: 'app-state-edit',
  templateUrl: './state-edit.component.html',
  styleUrls: ['./state-edit.component.scss'],
})
export class StateEditComponent implements OnChanges, OnInit {
  @Input() selectState: any;
  @Input() stateDataList: any;
  @Output() formClosed = new EventEmitter<void>();

  CountryDropdownData: any;

  formStateData = {
    STATE_CODE: '',
    STATE_NAME: '',
    COUNTRY_ID: '',
    ID: '',
  };
  dataGrid: any;
  state: any;
  sessionData: any;
  appType: any;

  constructor(private service: DataService) { }

  showState() {
    this.service.getStateData().subscribe((response) => {
      this.state = response;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectState'] && changes['selectState'].currentValue) {
      const data = changes['selectState'].currentValue;
      this.formStateData = data;
    }
  }

  getCountryDropDown() {
    this.service.getCountryData().subscribe((data: any) => {
      this.CountryDropdownData = data;
    });
  }
  ngOnInit(): void {
    this.getCountryDropDown();
    this.showState();
    this.sessionData_tax();
  }

  sessionData_tax() {
    this.sessionData = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    const config = this.sessionData?.Configuration;
    const parsedConfig = typeof config === 'string' ? JSON.parse(config) : config;
    this.appType = parsedConfig?.[0]?.APP_TYPE;
  }

  onRowUpdating(validationGroup: any) {
    const result = validationGroup.instance.validate();

    if (!result.isValid) {
      return;
    }

    const payload = {
      ID: this.formStateData.ID,
      // STATE_CODE: this.formStateData.STATE_CODE,
      STATE_NAME: this.formStateData.STATE_NAME,
      COUNTRY_ID: this.formStateData.COUNTRY_ID,
    };
    // SAFETY CHECK
    if (!this.stateDataList || this.stateDataList.length === 0) {
      notify(
        {
          message: 'State list not loaded. Please try again.',
          position: { at: 'top right', my: 'top right' },
        },
        'warning',
      );
      return;
    }

    const STATE_NAME = payload.STATE_NAME;
    const currentId = payload.ID;

    //   (x: any) =>
    //     x.ID !== currentId &&

    const isDuplicateName = this.stateDataList.some(
      (x: any) =>
        x.ID !== currentId &&
        x.STATE_NAME?.toLowerCase().trim() === STATE_NAME?.toLowerCase().trim(),
    );

    //       message: `${isDuplicateCode ? 'State Code already exists. ' : ''
    //         }${isDuplicateName ? 'State Name already exists.' : ''}`,
    //       position: { at: 'top right', my: 'top right' },
    //     },
    //     'warning',

    // API CALL
    this.service.UpdateState(payload).subscribe((data: any) => {
      if (data) {
        notify(
          {
            message: 'State updated Successfully',
            position: { at: 'top right', my: 'top right' },
          },
          'success',
        );

        this.formClosed.emit();
        this.showState();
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

  cancel() {
    this.formClosed.emit();
  }
}
