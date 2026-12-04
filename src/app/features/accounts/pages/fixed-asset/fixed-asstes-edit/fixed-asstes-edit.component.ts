import {
    Component,
    EventEmitter,
    Input, OnChanges, OnInit, Output,
    SimpleChanges,
    ViewChild
} from '@angular/core';
import notify from 'devextreme/ui/notify';

import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import {
    DxValidationGroupComponent
} from 'devextreme-angular';
import jsPDF from 'jspdf';
import { firstValueFrom } from 'rxjs';
import { DataService } from 'src/app/services';
@Component({
  selector: 'app-fixed-asstes-edit',
  templateUrl: './fixed-asstes-edit.component.html',
  styleUrls: ['./fixed-asstes-edit.component.scss'],
})
export class FixedAsstesEditComponent implements OnChanges, OnInit {
  @Output() popupClosed = new EventEmitter<void>();
  @Input() SelectFixedAssetData: any = {};
  @ViewChild('formValidationGroup', { static: false })
  formValidationGroup!: DxValidationGroupComponent;
  @ViewChild('newformValidationGroup', { static: false })
  newformValidationGroup!: DxValidationGroupComponent;
  @Input() fixedAssetId: any;
  AddFixedAssetsPopupVisible: boolean = false;
  purchaseDate: any;
  asseted_Data: any;
  FixedAssetsData: any = {
    CODE: '',
    DESCRIPTION: '',
    ASSET_TYPE_ID: null,
    ASSET_TYPE: '',
    ASSET_LEDGER_ID: null,
    ASSET_VALUE: '',
    USEFUL_LIFE: 0,
    RESIDUAL_VALUE: 0,
    DEPR_LEDGER_ID: null,
    DEPR_PERCENT: null,
    PURCH_DATE: '',
    IS_INACTIVE: false,
    DEPT_ID: 0,
    SUB_DEPT_ID: 0,
  };
  asset_ledgerData: any;
  FixedAssets: any;
  new_asset_type_popup!: boolean;
  New_Asset_type: any;
  canAdd = false;
  canEdit = false;
  canView = false;
  canDelete = false;
  canApprove = false;
  canPrint = false;

  pdfSrc: SafeResourceUrl | null = null;
  isPdfPopupVisible: boolean = false;
  selected_Company_id: any;
  userId: any;
  Department: any;
  SubDepartment: any;

  constructor(
    private dataService: DataService,
    private router: Router,
    private sanitizer: DomSanitizer,
  ) {
    this.sesstion_Details();

    const menuResponse = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    const menuGroups = menuResponse.MenuGroups || [];

    const packingRights = menuGroups
      .flatMap((group: any) => group.Menus)
      .find((menu: any) => menu.Path === '/fixed-assets');

    if (packingRights) {
      this.canAdd = packingRights.CanAdd;
      this.canEdit = packingRights.CanEdit;
      this.canDelete = packingRights.CanDelete;
      this.canPrint = packingRights.CanPrint;
      this.canView = packingRights.canView;
      this.canApprove = packingRights.CanApprove;
    }

    this.Get_dropdowns();
  }
  ngOnChanges(changes: SimpleChanges) {
    if (
      changes['SelectFixedAssetData'] &&
      changes['SelectFixedAssetData'].currentValue
    ) {
      this.FixedAssetsData = this.SelectFixedAssetData[0];
    }
  }

  sesstion_Details() {
    const sessionData = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');

    this.selected_Company_id =
      sessionData?.SELECTED_COMPANY?.COMPANY_ID ||
      userData?.SELECTED_COMPANY?.COMPANY_ID ||
      1;
    this.userId = sessionData?.USER_ID || userData?.USER_ID;
  }

  ngOnInit() {
    this.sesstion_Details();
    this.Get_dropdowns();
  }

  list_fixed_assets() {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
      USER_ID: this.userId || null,
    };
    this.dataService.list_Fixed_Asset_api(payload).subscribe((res: any) => {
      this.FixedAssets = res.Data;
    });
  }
  calculateDepreciation(event: any) {
    const life = event.value;
    if (life && life > 0) {
      const depreciation = +(100 / life).toFixed(2); // convert to number
      this.FixedAssetsData.DEPR_PERCENT = depreciation;
    } else {
      this.FixedAssetsData.DEPR_PERCENT = 0;
    }
  }

  Get_dropdowns() {
    this.dataService.Asset_type_Dropdown().subscribe((res: any) => {
      this.asseted_Data = res;
    });

    this.dataService.Asset_Leger_Dropdown().subscribe((res: any) => {
      this.asset_ledgerData = res;
    });

    const payload = {
      NAME: 'DEPT',
      COMPANY_ID: this.selected_Company_id,
      USER_ID: this.userId || null,
    };
    this.dataService.Common_Dropdown(payload).subscribe((res: any) => {
      this.Department = res;
    });

  }

  onDepartmentChange(e: any) {
    const selectedDeptId = e.value;

    const subdepartment = {
      NAME: 'SUB_DEPT',
      DEPT_ID: selectedDeptId,
      USER_ID: this.userId || null,
    };

    this.dataService.Get_SubDepartment_Dropdown(subdepartment)
      .subscribe((res: any) => {
        this.SubDepartment = res;
      });
  }

  async UpdateData() {
    // Await the asset list before proceeding
    try {
      const payload = {
        COMPANY_ID: this.selected_Company_id,
        USER_ID: this.userId || null,
      };
      const res: any = await firstValueFrom(
        this.dataService.list_Fixed_Asset_api(payload),
      );
      this.FixedAssets = res.Data;
    } catch (error) {
      console.error('Failed to fetch fixed assets', error);
      return;
    }

    //  Form validation
    const validationResult = this.formValidationGroup?.instance?.validate();
    if (!validationResult?.isValid) {
      return;
    }

    //  Check for duplicates
    const duplicateItems = this.FixedAssets?.filter((item: any) => {
      if (item.ID === this.FixedAssetsData.ID) return false;
      const codeMatch =
        (item.CODE?.trim().toLowerCase() || '') ===
        (this.FixedAssetsData.CODE?.trim().toLowerCase() || '');
      const descriptionMatch =
        (item.DESCRIPTION?.trim().toLowerCase() || '') ===
        (this.FixedAssetsData.DESCRIPTION?.trim().toLowerCase() || '');
      return codeMatch || descriptionMatch;
    });

    if (duplicateItems && duplicateItems.length > 0) {
      const duplicatedFields = [];
      if (
        duplicateItems.some(
          (item: any) =>
            (item.CODE?.trim().toLowerCase() || '') ===
            (this.FixedAssetsData.CODE?.trim().toLowerCase() || ''),
        )
      ) {
        duplicatedFields.push('Code');
      }
      if (
        duplicateItems.some(
          (item: any) =>
            (item.DESCRIPTION?.trim().toLowerCase() || '') ===
            (this.FixedAssetsData.DESCRIPTION?.trim().toLowerCase() || ''),
        )
      ) {
        duplicatedFields.push('Description');
      }

      const errorMessage = `Fixed Asset with the same ${duplicatedFields.join(' and ')} already exists!`;

      notify(
        {
          message: errorMessage,
          position: { at: 'top right', my: 'top right' },
          width: 300,
          displayTime: 2000,
        },
        'error',
      );
      return;
    }

    //  Build payload
    const payload = {
      ...this.FixedAssetsData,
      PURCH_DATE: this.purchaseDate, // or use this.purchaseDate if needed
    };

    //  Send API request
    this.dataService.Update_Fixed_Asset_api(payload).subscribe((res: any) => {
      notify(
        {
          message: 'This fixed asset updated successfully .',
          position: { at: 'top right', my: 'top right' },
          displayTime: 500,
        },
        'success',
      );
      this.popupClosed.emit();
    });
  }

  puchaseDataFormat(event: any) {
    this.purchaseDate = event.value;
  }

  closePopup() {
    this.popupClosed.emit();
  }

  Add_new_AssetType() {
    const validationResult = this.newformValidationGroup?.instance?.validate();
    if (!validationResult?.isValid) {
      return;
    }

    if (
      this.asseted_Data.some(
        (item: any) =>
          (item?.DESCRIPTION ?? '').toLowerCase().trim() ===
          (this.New_Asset_type ?? '').toLowerCase().trim(),
      )
    ) {
      notify(
        {
          message: 'This fixed asset type already exists.',
          position: { at: 'top right', my: 'top right' },
          displayTime: 1000,
        },
        'error',
      );
      return;
    }

    const payload = {
      ASSET_TYPE: this.New_Asset_type,
    };
    this.dataService.Add_Fixed_Asset_Tpe(payload).subscribe((res: any) => {
      this.new_asset_type_popup = false;
      this.Get_dropdowns();
    });
  }
  Add_new_AssetType_close() {
    this.new_asset_type_popup = false;
  }
  open_popup_new_assettype() {
    this.new_asset_type_popup = true;
  }

  viewPdf(): void {
    this.isPdfPopupVisible = true;
    this.dataService
      .select_Fixed_Asset(this.fixedAssetId)
      .subscribe((response: any) => {
        if (response) {
          this.pdfSrc = this.get_pdf(response);
        }
      });
  }

  get_pdf(data: any): SafeResourceUrl {
    const doc = new jsPDF('p', 'mm', 'a4');

    // ===========================
    //  RETURN PDF
    // ===========================
    const blob = doc.output('blob');
    const url = URL.createObjectURL(blob);
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
