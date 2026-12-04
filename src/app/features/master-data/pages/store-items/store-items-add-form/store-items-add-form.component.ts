import {
    ChangeDetectorRef,
    Component,
    EventEmitter,
    Input, OnChanges, OnInit, Output,
    SimpleChanges,
    ViewChild
} from '@angular/core';
import { DxDataGridComponent } from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services';
@Component({
  selector: 'app-store-items-add-form',
  templateUrl: './store-items-add-form.component.html',
  styleUrls: ['./store-items-add-form.component.scss'],
})
export class StoreItemsAddFormComponent implements OnInit, OnChanges {
  @Input() storeId!: number;
  @Input() filteredStores: any;
  @Input() defaultStore: boolean = false;
  @Input() itemsList: any;
  @Output() itemAdded = new EventEmitter<void>();
  @Output() storeDataUpdated = new EventEmitter<{
    storeIds: number[];
    items: any[];
  }>();
  @Output() formClosed = new EventEmitter<void>();
  @ViewChild(DxDataGridComponent, { static: true })
  dataGrid!: DxDataGridComponent;

  selectedRadioValue: string = '';
  departmentOptions: any;
  categoryOptions: any;
  brandOptions: any;
  supplierOptions: any;
  allDepartmentsSelected: boolean = false;
  allCategorySelected: boolean = false;
  allBrandSelected: boolean = false;
  allSupplierSelected: boolean = false;
  showItemsList = false;
  isPopupVisible = false;
  department: any;
  items: any;
  catagory: any;
  brand: any;
  supplier: any;
  selectedItems: any[] = [];
  store: any;
  selectedStoreIds: number[] = [];
  selectedStores: any;
  selectAllItems: any;
  selectedDepartmentId: number[] = [];
  selectedCategoryId: number[] = [];
  selectedBrandId: number[] = [];
  selectedSupplierId: number[] = [];
  allItems: any;
  filteredItemsList: any[] = [];
  category: any;
  isCurrentFormVisible = true;
  itemStoreAssociations: { [itemId: number]: number[] } = {};
  stores: any;
  selectedStoreNames: string[] = [];
  showHeaderFilter = true;
  selectedRowCount: number = 0;
  totalRowCount: number = 0;
  filteredRowCount: number = 0;
  gridData: any;
  selectedRowKeys: any;
  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showInfo = true;
  showNavButtons = true;
  allStores: any[] = [];
  itemsByStore: any;
  allItemsList: any;
  selectedStoreId: any;
  filteredStoreIds: any;
  selected_Company_id: any;

  constructor(
    private dataservice: DataService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.sesstion_Details();
    this.listItems();
    this.getStore();
    this.selectedStores = [this.storeId];
  }

  ngOnChanges(changes: SimpleChanges) {
    this.selectedStores = this.storeId;
    this.listItems();
    if (this.selectedStores == 1) {
      this.listItemsByStore(this.storeId);
    } else {
      // If storeId is 1, display all items
      this.filteredItemsList = this.allItems;
    }
    if (changes.filteredStores && changes.filteredStores.currentValue) {
      this.filteredStoreIds = this.filteredStores.map((store: any) => store.ID);
      if (this.storeId === 1) {
        this.filteredItemsList = this.allItems;
      }

      const hasDefaultStore = this.filteredStores.some(
        (store: any) => store.IS_DEFAULT_STORE,
      );
      if (hasDefaultStore) {
        this.filteredItemsList = this.allItemsList;
        this.getStore();
      } else {
        this.store = this.filteredStores;
        this.selectedStoreId = this.filteredStores.map(
          (store: any) => store.ID,
        );
        this.cdr.detectChanges();
      }
    }
  }

  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');
    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;
  }

  getStore() {
    const payload = {
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataservice.getStoresData(payload).subscribe((response) => {
      // Filter the stores to exclude the store with ID 1
      this.store = response.filter((store: any) => store.ID !== 1);

      // Log the filtered stores list
    });
  }

  onRefreshButtonClick() {
    this.refreshItems();
  }
  refreshItems() {
    this.listItems();
    this.selectedRowKeys = null;
    this.selectedStores = null;
  }

  closeForm() {
    this.formClosed.emit();
    this.selectedRowKeys = null;
    this.selectedStores = null;
  }

  listItems() {
    this.dataservice.getItemsData().subscribe(
      (items: any) => {
        if (this.filteredStores.IS_DEFAULT_STORE == true) {
          this.filteredItemsList = this.allItems;
        }
        this.allItems = items.data;
        this.allItemsList = this.allItems;
        this.filterItems();
        this.totalRowCount = this.allItems.length;
      },
      (error: any) => {
        console.error('Error fetching items:', error);
      },
    );
  }

  filterItems() {
    if (this.itemsList && this.allItems) {
      // Log the filteredStores array

      // Check if any store has IS_DEFAULT_STORE set to true
      const isDefaultStore = this.filteredStores.some(
        (store: any) => store.IS_DEFAULT_STORE,
      );

      if (isDefaultStore) {
        // If there's a store with IS_DEFAULT_STORE true, set filteredItemsList to allItems
        this.filteredItemsList = this.allItems;
      } else {
        // Filter items based on itemsList if no store with IS_DEFAULT_STORE true
        this.filteredItemsList = this.allItems.filter(
          (item: any) =>
            !this.itemsList.some((excludeItem: any) => excludeItem.ID === item.ID),
        );
      }

      this.filteredRowCount = this.filteredItemsList.length;
    }
  }

  listItemsByStore(storeId: number) {
    this.dataservice.getItemsByStoreId(storeId).subscribe(
      (response: any) => {
        this.itemsByStore = response.data;
      },
      (error) => {
        console.error('Error fetching items by store ID:', error);
      },
    );
  }

  onItemSelectionChanged(e: any) {
    this.selectedRowCount = e.selectedRowKeys.length;
    this.totalRowCount = this.allItems.length;
    this.selectedRowCount = e.selectedRowKeys.length || 0;
    this.selectedItems = e.selectedRowsData;
  }

  onStoreSelectionChanged(e: any) {
    this.selectedStores = e.selectedRowsData;
    this.selectedStoreIds = this.selectedStores.map((store: any) => store.ID);
    if (this.selectedStoreIds.length > 0) {
      this.selectedStoreId = this.selectedStoreIds[0];
    }
  }

  saveItemsToStore() {
    if (this.store.ID == 1) {
      this.confirmMove();
    } else {
      if (this.selectedItems.length > 0 && this.filteredStores.length > 0) {
        this.filteredStores.forEach((store: any) => {
          this.selectedItems.forEach((item) => {
            const payload = {
              ITEM_ID: item.ID,
              STORE_ID: this.selectedStoreId,
              STORE_SALE_PRICE: store.SALE_PRICE,
              STORE_SALE_PRICE1: store.SALE_PRICE1,
              STORE_SALE_PRICE2: store.SALE_PRICE2,
              STORE_SALE_PRICE3: store.SALE_PRICE3,
              STORE_SALE_PRICE4: store.SALE_PRICE4,
              STORE_SALE_PRICE5: store.SALE_PRICE5,
              COST: store.COST || item.COST,
              STORE_IS_INACTIVE: store.IS_INACTIVE,
              STORE_IS_NOT_SALE_ITEM: store.IS_NOT_SALE_ITEM,
              STORE_IS_NOT_SALE_RETURN: store.IS_NOT_SALE_RETURN,
              STORE_IS_PRICE_REQUIRED: store.IS_PRICE_REQUIRED,
              STORE_IS_NOT_DISCOUNTABLE: store.IS_NOT_DISCOUNTABLE,
            };

            this.dataservice.pushItemToStore(payload).subscribe(
              (response) => {
                try {
                  notify(
                    {
                      message: 'Item is added successfully',
                      position: { at: 'top right', my: 'top right' },
                    },
                    'success',
                  );
                } catch {}
                this.closeForm();
                this.filteredItemsList;
                this.refreshDataGrid();
                this.dataGrid.instance.refresh();
              },
              (error) => {
                console.error('Error inserting data', error);
              },
            );
          });
        });
        this.isPopupVisible = false;
      }
    }
  }

  confirmMove(): void {
    if (this.selectedItems.length > 0 && this.selectedStores.length > 0) {
      this.selectedStores.forEach((store: any) => {
        this.selectedItems.forEach((item) => {
          const payload = {
            ITEM_ID: item.ID,
            STORE_ID: this.selectedStoreId,
            STORE_SALE_PRICE: store.SALE_PRICE,
            STORE_SALE_PRICE1: store.SALE_PRICE1,
            STORE_SALE_PRICE2: store.SALE_PRICE2,
            STORE_SALE_PRICE3: store.SALE_PRICE3,
            STORE_SALE_PRICE4: store.SALE_PRICE4,
            STORE_SALE_PRICE5: store.SALE_PRICE5,
            COST: store.COST || item.COST,
            STORE_IS_INACTIVE: store.IS_INACTIVE,
            STORE_IS_NOT_SALE_ITEM: store.IS_NOT_SALE_ITEM,
            STORE_IS_NOT_SALE_RETURN: store.IS_NOT_SALE_RETURN,
            STORE_IS_PRICE_REQUIRED: store.IS_PRICE_REQUIRED,
            STORE_IS_NOT_DISCOUNTABLE: store.IS_NOT_DISCOUNTABLE,
          };

          this.dataservice.pushItemToStore(payload).subscribe(
            (response) => {
              try {
                notify(
                  {
                    message: 'Item is added successfully',
                    position: { at: 'top right', my: 'top right' },
                  },
                  'success',
                );
                this.dataGrid.instance.refresh();
                this.refreshDataGrid();
                this.onRefreshButtonClick();
              } catch {}
              this.closeForm();
            },
            (error) => {
              console.error('Error inserting data', error);
            },
          );
        });
      });
      this.isPopupVisible = false;
    } else {
      console.warn('Please select items and stores.');
    }
  }

  refreshDataGrid() {
    this.listItemsByStore(this.storeId);
  }
  openPopup(): void {
    this.isPopupVisible = true;
  }

  prepareStoreData(): void {
    this.store.forEach((s: any) => {
      s.isSelected = this.selectedItems.some((item) => item.storeId === s.ID);
    });
  }

  cancelMove() {
    this.isPopupVisible = false;
  }

  close() {
    this.isPopupVisible = false; // Hide the popup

  }
}
