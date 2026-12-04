import {
    ChangeDetectorRef,
    Component,
    EventEmitter, OnInit, Output,
    ViewChild
} from '@angular/core';
import { Router } from '@angular/router';
import { DxDataGridComponent } from 'devextreme-angular';
import { AuthService, DataService } from 'src/app/services';
import { StoreItemsComponent } from '../store-items/store-items.component';
@Component({
  selector: 'app-store-items-list',
  templateUrl: './store-items-list.component.html',
  styleUrls: ['./store-items-list.component.scss'],
})
export class StoreItemsListComponent implements OnInit {
  @ViewChild(StoreItemsComponent) StoreItemsComponent!: StoreItemsComponent;
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;

  @Output()
  editingStart = new EventEmitter<any>();

  isListVisible: boolean = false;
  isPopupVisible: boolean = false;
  addFormPopupVisible: boolean = false;
  items: any;
  itemsList: any;
  store: any[] = [];
  selectedStoreId: number = 1;
  popupTitle: string = 'Item Details';
  selectedData: any = {};
  storeName: any;
  department: any;
  catagory: any;
  brand: any;
  supplier: any;
  departmentOptions: any;
  storeList: any;
  filteredStores: any;
  isDefaultStore: boolean = true;
  itemsByStore: any;
  allItems: any;
  allItemsList: any;
  totalRowCount: any;
  filteredStoreList: any[] = [];
  filteredStoreId: any;
  selected_Company_id: any;

  constructor(
    private dataservice: DataService,
    authservice: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {
    dataservice.getDropdownData('STORE').subscribe((data) => {
      this.store = data;
    });
    dataservice.getDropdownData('DEPARTMENT').subscribe((data) => {
      this.department = data;
    });
    dataservice.getDropdownData('ITEMCATEGORY').subscribe((data) => {
      this.catagory = data;
    });
    dataservice.getDropdownData('BRAND').subscribe((data) => {
      this.brand = data;
    });
    dataservice.getDropdownData('SUPPLIER').subscribe((data) => {
      this.supplier = data;
    });
  }

  ngOnInit() {
    this.loadStores();
    this.getStoresById(this.selectedStoreId);
    this.getSelectedItemsData(this.selectedData);

    this.sesstion_Details();
    this.getDepartment();
  }

  getDepartment() {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataservice.getDepartmentData(payload).subscribe(
      (response: any) => {
        this.departmentOptions = response.map((item: any) => ({
          ...item,
          selected: false, // Initialize a 'selected' property for each item
        }));
      },
      (error) => {
        console.error('Error fetching departments:', error);
      },
    );
  }

  listAllItems() {
    //   COMPANY_ID: this.selected_Company_id,
    this.dataservice.getItemsData().subscribe(
      (items: any) => {
        this.allItems = items.data;
        this.allItemsList = this.allItems;

        this.totalRowCount = this.allItems.length;
      },
      (error: any) => {
        console.error('Error fetching items:', error);
      },
    );
  }

  refreshItems() {
    if (this.selectedData && this.selectedData.ID) {
      this.getSelectedItemsData(this.selectedData);
    }
  }

  openPopup() {
    this.isPopupVisible = true;
    this.cdr.detectChanges();
  }

  openAddFormPopup() {
    this.addFormPopupVisible = true;
    this.cdr.detectChanges();
  }

  closePopup() {
    this.isPopupVisible = false;
    this.cdr.detectChanges();
  }

  closeAddFormPopup() {
    this.addFormPopupVisible = false;
    this.cdr.detectChanges();
  }

  onDropdownValueChanged(event: any) {
    const storeId = event.value; // Get the selected store ID

    // Call the function to filter the stores by the same ID
    this.getStoresById(storeId);
  }

  // Step 2: Function to filter stores by the same storeId
  getStoresById(storeId: any) {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataservice.getStoresData(payload).subscribe((response) => {
      this.filteredStores = response.filter(
        (store: any) => store.ID === storeId,
      ); // Filter stores by ID
      if (this.filteredStores && this.filteredStores.length > 0) {
        this.filteredStores.forEach((store: any) => {
        });
        this.filteredStoreId = this.filteredStores[0].ID;
        this.listItemsByStoreId(storeId);
      } else {
      }
    });
  }

  loadStores() {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataservice.getStoresData(payload).subscribe((response) => {
      this.store = response;
      // Filter out the default store (ID = 1) from the dropdown list
      this.filteredStoreList = this.store.filter((store) => store.ID !== 1);

    });
  }

  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');

    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;
  }

  listItemsByStoreId(storeId: number) {
    if (storeId == 1) {
      //   COMPANY_ID: this.selected_Company_id,
      this.dataservice.getItemsData().subscribe((response: any) => {
        this.items = response;
        this.itemsList = response.data;
      });
    } else {
      this.dataservice.getItemsByStoreId(storeId).subscribe(
        (response: any) => {
          this.items = response;
          this.itemsList = response.data;
          this.dataGrid.instance.refresh();
        },
        (error) => {
          console.error('Error fetching items:', error);
        },
      );
    }
  }

  onDetailsButtonClick = (e: any) => {
    e.event.stopPropagation();
    this.openPopup();
    this.getSelectedItemsData(e.row.data.ID);
  };

  onPopupHiding() {
    this.refreshDataGrid();
    this.isPopupVisible = false;
  }

  getSelectedItemsData(data: any): void {
    if (data) {
      this.dataservice.selectItems(data).subscribe((response: any) => {
        this.selectedData = response;
      });
    } else {
      console.warn('No valid data ID provided:', data);
    }
  }

  handleFormClosed() {
    this.addFormPopupVisible = false;
    this.dataGrid.instance.refresh();
    this.refreshDataGrid();
  }
  refreshDataGrid() {
    if (this.selectedStoreId) {
      // Call the method to fetch items by store ID
      this.listItemsByStoreId(this.selectedStoreId);
    }
  }

  updateItems(newItems: any[]) {
    this.items = newItems;
  }

  // Add this method to handle added items from the AddFormComponent
  onItemAdded(item: any) {
    this.itemsList.push(item); // Push the new item into the storeList array
  }

  addItems() {}
}
