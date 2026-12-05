import { Component, NgZone, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxDataGridComponent, DxFileUploaderComponent } from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services';
import { ExportService } from 'src/app/services/export.service';
import { confirm } from 'devextreme/ui/dialog';
import { NotifyType } from '@devexpress/analytics-core/analytics-internal';

@Component({
  selector: 'app-upload-packing-image',
  templateUrl: './upload-packing-image.component.html',
  styleUrls: ['./upload-packing-image.component.scss']
})
export class UploadPackingImageComponent {
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid: DxDataGridComponent | undefined;
  @ViewChild('imageUploader')
  imageUploader!: DxFileUploaderComponent;


  ImageUploadDataSource: any[] = []

  isFilterRowVisible = false;
  isFilterOpened = false;
  canAdd = false;
  canEdit = false;
  canView = false;
  canDelete = false;
  canApprove = false;
  canPrint = false;
  auto: string = 'auto';
  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  selectedRows: any[] = [];
  selectedRowKeys: any[] = [];
  isUploadPopupVisible = false;
  selectedImage: File | null = null;
  sessionData: any;
  selectedCompanyId: any;
  imagePreviewUrl: string | null = null;
  isImagePreviewVisible = false;
  selectedImageFile: File | null = null;
  popupHeight: string = 'auto';
  isGridImageVisible = false;
  gridImageUrl = '';





  searchButtonOptions = {
    icon: 'search',
    hint: 'Show / Hide Filters',
    elementAttr: { class: 'toolbar-icon-btn' }, // global style
    onClick: () => this.toggleFilters(),
  };

  refreshButtonOptions = {
    icon: 'refresh',
    hint: 'Refresh',
    elementAttr: { class: 'toolbar-icon-btn' },
    // onClick: () => this.refreshGrid(),
    onClick: () => {
      this.zone.run(() => this.refreshGrid());
    },
    text: '',
  };

  uploadImageButtonOptions = {
    text: 'Upload Image',
    icon: 'upload',
    type: 'default',
    stylingMode: 'contained',
    onClick: () => this.openUploadPopup()
  };
  imageUrl: any;


  toggleFilters() {
    this.isFilterOpened = !this.isFilterOpened;

    const grid = this.dataGrid?.instance; // Assuming you have @ViewChild('dataGrid') dataGrid: DxDataGridComponent;

    if (grid) {
      grid.option('filterRow.visible', this.isFilterOpened);
      grid.option('headerFilter.visible', this.isFilterOpened);
    }
  }

  refreshGrid() {
    if (this.dataGrid?.instance) {
      this.dataGrid.instance.refresh(); // Or reload data from API if needed
    }
    this.showPackingList();
  }

  constructor(
    private dataservice: DataService,
    private exportService: ExportService,
    private zone: NgZone,
    private router: Router,
  ) { }

  ngOnInit(): void {
    const currentUrl = this.router.url;

    const menuResponse = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );

    const menuGroups = menuResponse.MenuGroups || [];

    const packingRights = menuGroups
      .flatMap((group: any) => group.Menus)
      .find((menu: any) => menu.Path === currentUrl);

    if (packingRights) {
      this.canAdd = packingRights.CanAdd;
      this.canEdit = packingRights.CanEdit;
      this.canDelete = packingRights.CanDelete;
      this.canPrint = packingRights.CanPrint;
      this.canView = packingRights.canView;
      this.canApprove = packingRights.CanApprove;
    }
    this.sessionData_tax();
    this.showPackingList();
  }

  sessionData_tax() {
    this.sessionData = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    this.selectedCompanyId = this.sessionData.SELECTED_COMPANY.COMPANY_ID;
    // this.imageUrl = this.sessionData.GeneralSettings.IMAGE_PATH
    this.imageUrl = 'https://images.mmarkonline.com/';

  }

  statusCellTemplate = (cellElement: any, cellInfo: any) => {
    const status = cellInfo.value; // Get the value from `calculateCellValue`

    // Determine background color and display text based on the status
    const color = status === 'Inactive' ? 'red' : 'green';
    const text = status; // Use the calculated value ("Inactive" or "Active")

    // Apply the dynamic styles and content
    cellElement.innerHTML = `
      <span style="
        background-color: ${color};
        color: white;
        padding: 2px 3px;
        border-radius: 5px;
        display: inline-block;
        text-align: center;
        min-width: 60px;"
      >
        ${text}
      </span>`;
  };

  validation: boolean = false;

  getStatusFlagClass(status: any): string {
    if (status === 'Active') {
      return 'flag-green';
    } else if (status === 'Inactive') {
      return 'flag-red';
    }

    return '';
  }

  getImageUrl(imageName: string): string {
    if (!imageName) return '';

    return `http://images.mmarkonline.com/${imageName}`;
  }

  onImageError(event: any) {
    console.log('Image failed to load:', event.target.src);
  }

  onSelectionChanged(e: any) {
    this.selectedRows = e.selectedRowsData;
    this.selectedRowKeys = e.selectedRowKeys;

    console.log('Selected Rows:', this.selectedRows);
    console.log('Selected Row Keys:', this.selectedRowKeys);
  }

  // Open upload popup
  openUploadPopup() {
    if (!this.selectedRows || this.selectedRows.length === 0) {
      notify('Please select at least one row.', 'warning', 2000);
      return;
    }

    this.selectedImage = null;
    this.selectedImageFile = null;
    this.imagePreviewUrl = null;

    // Calculate popup height based on selected items
    const itemHeight = 160;
    const fixedSectionHeight = 280;
    const maxHeight = window.innerHeight * 0.95;

    const calculatedHeight =
      (this.selectedRows.length * itemHeight) + fixedSectionHeight;

    this.popupHeight = `${Math.min(calculatedHeight, maxHeight)}px`;

    this.isUploadPopupVisible = true;
  }

  // Get selected image
  onImageSelected(e: any) {
    const file: File | undefined = e.value?.[0];

    if (file) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
      const maxSize = 5 * 1024 * 1024;

      if (!allowedTypes.includes(file.type)) {
        notify('Only JPG, PNG or WEBP images are allowed.', 'error', 2500);
        this.imageUploader?.instance.reset();
        return;
      }

      if (file.size > maxSize) {
        notify('Image must be 5 MB or smaller.', 'error', 2500);
        this.imageUploader?.instance.reset();
        return;
      }
    }

    // ---- your existing code below, unchanged ----
    this.selectedImageFile = e.value?.[0] || null;
    this.selectedImage = e.value && e.value.length > 0 ? e.value[0] : null;

    this.imagePreviewUrl = null;

    if (this.selectedImage) {
      this.imagePreviewUrl = URL.createObjectURL(this.selectedImage);
    }
  }

  showImagePreview() {
    if (this.imagePreviewUrl) {
      this.isImagePreviewVisible = true;
    }
  }

  openGridImagePreview(imageName: string) {
    if (!this.hasRealImage(imageName)) return;

    const url = this.getImageUrl(imageName);
    if (!url) return;

    this.gridImageUrl = url;
    this.isGridImageVisible = true;
  }
  hasRealImage(imageName: string): boolean {
    return !!imageName && imageName.trim().toLowerCase() !== 'noimage.jpg';
  }

  // Upload image
  uploadImage() {

    if (!this.selectedImage) {
      notify('Please select an image.', 'warning', 2000);
      return;
    }

    // Get existing image values from selected rows
    const images = this.selectedRows.map((item: any) => item.IMAGE);

    // Check whether selected rows have different images
    const uniqueImages = [...new Set(images)];

    if (uniqueImages.length > 1) {

      confirm(
        'Selected images are different. Are you sure you want to change them?',
        'Confirm Image Change'
      ).then((result: boolean) => {

        if (result) {
          this.saveImage();
        }

      });

    } else {
      this.saveImage();
    }
  }

  // saveImage() {
  //   if (!this.selectedImage) {
  //     notify('Please select an image.', 'warning', 2000);
  //     return;
  //   }

  //   if (!this.selectedRows?.length) {
  //     notify('Please select at least one item.', 'warning', 2000);
  //     return;
  //   }

  //   const payload = {
  //     ID: this.selectedRows[0].ID.toString(),
  //     IMAGE_NAME: this.selectedImage.name
  //   };


  //   console.log('Save payload:', payload);

  //   this.dataservice.SaveUploadImage(payload).subscribe({
  //     next: (res: any) => {
  //       if (res.Flag === 1) {
  //         notify(res.Message || 'Image saved successfully.', 'success', 2000);
  //         this.showPackingList();
  //         this.isUploadPopupVisible = false;
  //       } else {
  //         notify(res.Message || 'Unable to save image.', 'error', 2000);
  //       }
  //     },
  //     error: (error: any) => {
  //       console.error('Save image error:', error);
  //       notify('Something went wrong while saving.', 'error', 2000);
  //     }
  //   });
  // }


  saveImage() {
    if (!this.selectedImage) {
      notify('Please select an image.', 'warning', 2000);
      return;
    }

    if (!this.selectedRows?.length) {
      notify('Please select at least one item.', 'warning', 2000);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {

      const base64String = reader.result as string;

      const payload = {
        ID: this.selectedRows.map((item: any) => item.ID).join(',').toString(),
        IMAGE_NAME: this.selectedImage!.name,
        IMAGE_BASE64: base64String.split(',')[1]
      };

      console.log('Save payload:', payload);

      this.dataservice.SaveUploadImage(payload).subscribe({
        next: (res: any) => {
          if (res.Flag === 1) {
            notify(res.Message || 'Image saved successfully.', 'success', 2000);
            this.showPackingList();
            this.isUploadPopupVisible = false;
          } else {
            notify(res.Message || 'Unable to save image.', 'error', 2000);
          }
        },
        error: (error: any) => {
          console.error('Save image error:', error);
          notify('Something went wrong while saving.', 'error', 2000);
        }
      });
    };

    reader.onerror = () => {
      notify('Unable to read the selected image.', 'error', 2000);
    };

    reader.readAsDataURL(this.selectedImage);
  }


  onExporting(event: any) {
    const fileName = 'Packing-list';
    this.dataservice.exportDataGrid(event, fileName);
  }


  showPackingList() {
    const payload = {
      UNIT_ID: this.selectedCompanyId
    }
    this.dataservice.PackingListforUploadImage(payload).subscribe((res: any) => {
      if (res.Flag === 1) {
        this.ImageUploadDataSource = (res.View_Uploads || []).map(
          (item: any, index: number) => ({
            ...item,
            SL_NO: index + 1
          })
        );

        this.ImageUploadDataSource.forEach((item: any) => {
          this.getImageUrl(item.IMAGE_NAME);
        });
      } else {
        this.ImageUploadDataSource = [];
      }
    })
  }

  onEditingRow(e: any) { }
  onRowRemoving(e: any) { }

  resetUploadForm() {
    // Reset file uploader UI
    this.imageUploader?.instance.reset();

    // Reset selected file
    this.selectedImage = null;
    this.selectedImageFile = null;

    // Reset image preview
    if (this.imagePreviewUrl) {
      URL.revokeObjectURL(this.imagePreviewUrl);
      this.imagePreviewUrl = null;
    }

    this.isImagePreviewVisible = false;

    // Reset selected rows
    this.selectedRows = [];
    this.selectedRowKeys = [];

    this.dataGrid?.instance.clearSelection();
  }
}
