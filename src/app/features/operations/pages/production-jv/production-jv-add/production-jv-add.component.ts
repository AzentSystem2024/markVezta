import {
    Component,
    EventEmitter,
    Input,
    NgZone, OnInit, Output,
    ViewChild
} from '@angular/core';
import { DxDataGridComponent } from 'devextreme-angular';
import { confirm } from 'devextreme/ui/dialog';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-production-jv-add',
  templateUrl: './production-jv-add.component.html',
  styleUrls: ['./production-jv-add.component.scss'],
})
export class ProductionJvAddComponent implements OnInit {
  @ViewChild('itemsGridRef', { static: false })
  itemsGrid!: DxDataGridComponent;
  @Output() formClosed = new EventEmitter<void>();
  @Input() isEditing: boolean = false;
  @Input() EditingResponseData: any;
  @Input() selectedProductionType: 'ARTICLE' | 'BOX' = 'ARTICLE';

  Article: any;
  gridData: any[] = [];
  totalAmount: number = 0;
  finalCost: number = 0;
  unitProductCost: number = 0;
  isApproved: boolean = false;

  productionJVFormData: any = {
    ID: 0,
    DOC_NO: '',
    COMPANY_ID: '',
    FIN_ID: '',
    USER_ID: '',
    REF_NO: '',
    PRODUCTION_DATE: new Date(),
    REMARKS: '',
    TOTAL_ITEM_COST: 0,
    ADDL_COST: 0,
    COST_OF_PRODUCTION: 0,
    PRODUCT_ID: 0,
    UNIT_PRODUCT_COST: 0,
    PROD_QTY: 0,
    STATUS: 1,
    PRODUCTION_TYPE: 1, // 1 = ARTICLE, 2 = BOX

    RawMaterials: [
      {
        ID: 0,
        UOM: '',
        REQUIRED_QTY: 0,
        QTY_AVAILABLE: 0,
        USED_QTY: 0,
        QUANTITY: 0,
        COST: 0,
        AMOUNT: 0,
      },
    ],
  };
  selected_Company_id: any;
  selected_fin_id: any;
  user_id: any;
  isComponentsPopupVisible: boolean = false;

  componentPopupData: any[] = [];

  componentDate: any = new Date();
  selectedItemId!: number;
  selectedArticleProductionId: any;

  constructor(
    private dataservice: DataService,
    private ngZone: NgZone,
  ) {
    this.sesstion_Details();
    this.get_ProductDropdown();
  }

  ngOnInit() {
    this.sesstion_Details();
    this.get_ProductDropdown();
    if (!this.isEditing) {
      this.initAddForm();
    }
    if (!this.isEditing) {
      this.productionJVFormData.PRODUCTION_DATE = new Date();
    }

    this.isEditDataAvailable();
  }

  initAddForm() {
    this.productionJVFormData = {
      ID: 0,
      DOC_NO: '',
      COMPANY_ID: this.selected_Company_id,
      FIN_ID: this.selected_fin_id,
      USER_ID: this.user_id,
      REF_NO: '',
      PRODUCTION_DATE: new Date(), // ✅ ALWAYS SET
      REMARKS: '',
      TOTAL_ITEM_COST: 0,
      ADDL_COST: 0,
      COST_OF_PRODUCTION: 0,
      PRODUCT_ID: 0,
      UNIT_PRODUCT_COST: 0,
      PROD_QTY: 0,
      STATUS: 1,
      PRODUCTION_TYPE: 1,
      RawMaterials: [],
    };

    this.gridData = [];
    this.totalAmount = 0;
    this.finalCost = 0;
    this.unitProductCost = 0;

    this.getPendingNo(); // ✅ ALWAYS FETCH NEW DOC NO
  }

  //==================== Production Qty Change Handler ===================//
  onProductionQtyChange() { }

  onProductChange(e: any) {
    const selectedProductId = e.value;

    if (!selectedProductId) {
      return;
    }

    this.productionJVFormData.PRODUCT_ID = selectedProductId;

    //  Call API
  }

  sesstion_Details() {
    const sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');

    this.selected_Company_id = sessionData.SELECTED_COMPANY.COMPANY_ID;

    this.selected_fin_id = sessionData.FINANCIAL_YEARS[0].FIN_ID;

    this.user_id = sessionData.USER_ID;
    //
  }

  onRowRemoved(e: any) { }

  onEditorPreparing(e: any) {
    if (e.dataField === 'USED_QTY') {
      e.editorOptions = e.editorOptions || {};

      e.editorOptions.elementAttr = {
        style: `
        height: 100%;
        margin: 0;
        padding: 0;
        display: flex;
        align-items: center;
      `,
      };

      // Make sure the input fits snugly inside
      e.editorOptions.inputAttr = {
        style: `
        height: 100%;
        padding: 0 4px;
        box-sizing: border-box;
      `,
      };

      // Remove spin buttons to prevent layout changes
      if (e.editorName === 'dxNumberBox') {
        e.editorOptions.showSpinButtons = false;
      }
    }

    // Only for data rows & USED_QTY column
    if (e.parentType === 'dataRow' && e.dataField === 'USED_QTY') {
      const originalOnValueChanged = e.editorOptions.onValueChanged;

      e.editorOptions.onValueChanged = (args: any) => {
        //  Update USED_QTY
        e.row.data.USED_QTY = Number(args.value) || 0;

        //  Recalculate amount
        this.calculateAmount(e.row.data);

        //  Update totals
        this.calculateTotalAmount();

        if (originalOnValueChanged) {
          originalOnValueChanged(args);
        }
      };
    }
  }

  Cancel() {
    this.resetForm();
    this.formClosed.emit();
  }

  calculateAmount(row: any) {
    const qtyUsed = Number(row.USED_QTY) || 0;
    const price = Number(row.COST) || 0;
    row.AMOUNT = qtyUsed * price;
  }

  //   //  VALIDATION: Product required
  //         message: 'Please select a Product',
  //         position: { at: 'top right', my: 'top right' },
  //       },
  //       'warning',
  //       3000,

  //   //  VALIDATION: Production Qty required
  //         message: 'Please enter Production Quantity',
  //         position: { at: 'top right', my: 'top right' },
  //       },
  //       'warning',
  //       3000,

  //     ARTICLE_ID: this.productionJVFormData.PRODUCT_ID,

  //       //  Set grid data ONLY here

  fillComponents(): void {
    this.isComponentsPopupVisible = true;
    this.componentPopupData = [];

    const selectedDate = this.componentDate
      ? new Date(this.componentDate)
      : new Date();

    const payload = {
      PRODUCTION_DATE: [
        selectedDate.getFullYear(),
        String(selectedDate.getMonth() + 1).padStart(2, '0'),
        String(selectedDate.getDate()).padStart(2, '0')
      ].join('-')
    };

    this.dataservice
      .get_Product_In_Article_Production_Api(payload)
      .subscribe({
        next: (response: any) => {

          if (
            response?.Flag === 1 &&
            Array.isArray(response?.Data)
          ) {
            // Bind all API records to the grid
            this.componentPopupData = response.Data;

          } else {
            this.componentPopupData = [];
          }
        },
        error: (error: any) => {
          console.error('Error fetching article production list:', error);
          this.componentPopupData = [];
        }
      });
  }

  onComponentDateChanged(e: any): void {
    const selectedDate = e.value;

    if (!selectedDate) {
      this.componentPopupData = [];
      return;
    }

    this.fillComponents();
  }

  onComponentSelected(e: any): void {
    const selectedArticle = e.data;

    this.calculateFinalCost();

    this.productionJVFormData.PROD_QTY =
      Number(selectedArticle.QUANTITY_PRODUCED) || 0;

    // Pass the actual ID to the save API
    this.productionJVFormData.PRODUCT_ID =
      Number(selectedArticle.ITEM_ID) || 0;
    this.selectedItemId = Number(selectedArticle.ITEM_ID) || 0;

    this.selectedArticleProductionId =
      selectedArticle.ARTICLE_PRODUCTION_ID || '';

    // Keep the value in the form model as well
    this.productionJVFormData.ARTICLE_PRODUCTION_ID =
      this.selectedArticleProductionId;
    // Display the description in   the Product field
    this.productionJVFormData.PRODUCT_DESCRIPTION =
      selectedArticle.DESCRIPTION || '';

    // Bind the selected article's Items details to the main grid
    this.gridData = (selectedArticle.Items || []).map((item: any) => ({
      ...item,
      REQUIRED_QTY: (Number(item.QUANTITY) || 0) * this.productionJVFormData.PROD_QTY,
      QTY_AVAILABLE: Number(item.QTY_AVAILABLE) || 0,
      USED_QTY: (Number(item.QTY_AVAILABLE) || 0),
      COST: Number(item.COST) || 0,
      AMOUNT:
        (Number(item.QTY_AVAILABLE) || 0) *
        (Number(item.COST) || 0)
    }));

    // Calculate total item amount first
    this.calculateTotalAmount();

    // Calculate final cost = total amount + additional cost
    this.calculateFinalCost();

    // Update unit product cost
    this.calculateUnitProductCost();

    // Close the popup after selecting an article
    this.isComponentsPopupVisible = false;
    // You can use selectedArticle to populate your form
  }

  onCellValueChanged(e: any) {
    const field = e?.column?.dataField;

    if (field === 'USED_QTY' || field === 'COST') {
      this.calculateAmount(e.data);
      this.calculateTotalAmount();
    }
  }

  calculateFinalCost() {
    this.finalCost =
      (Number(this.totalAmount) || 0) +
      (Number(this.productionJVFormData.ADDL_COST) || 0);

    this.calculateUnitProductCost();
  }

  calculateTotalAmount() {
    this.totalAmount = this.gridData.reduce((sum, row) => {
      return sum + (Number(row.AMOUNT) || 0);
    }, 0);

    this.calculateFinalCost();
  }

  onAdditionalCostChange(e: any) {
    this.productionJVFormData.ADDL_COST = Number(e.value) || 0;
    this.calculateFinalCost();
  }

  //==================== Calculate Unit Product Cost ===================//
  calculateUnitProductCost() {
    const prodQty = Number(this.productionJVFormData.PROD_QTY) || 0;
    const totalCost = Number(this.finalCost) || 0;

    if (prodQty > 0) {
      this.unitProductCost = totalCost / prodQty;
    } else {
      this.unitProductCost = 0; // avoid divide-by-zero
    }

  }

  private formatDateForApi(date: Date | string): string {
    if (!date) return '';

    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`; // yyyy-MM-dd
  }

  isEditDataAvailable() {
    if (!this.isEditing || !this.EditingResponseData) {
      return; // Not edit mode → nothing to load
    }

    const header = this.EditingResponseData.Header;
    const rawMaterials = this.EditingResponseData.RawMaterials || [];

    // ================= DATE PARSE =================
    const productionDate = header.PROD_DATE
      ? new Date(header.PROD_DATE)
      : new Date();

    // ================= HEADER BINDING =================
    this.productionJVFormData = {
      ID: header.PRODUCTION_ID,
      DOC_NO: header.PROD_NO,
      COMPANY_ID: this.selected_Company_id,
      FIN_ID: this.selected_fin_id,
      USER_ID: this.user_id,
      PRODUCT_DESCRIPTION: header.DESCRIPTION || '',
      REF_NO: header.REF_NO,
      PRODUCTION_DATE: productionDate,
      REMARKS: header.REMARKS || '',
      TOTAL_ITEM_COST: header.TOTAL_COST || 0,
      ADDL_COST: header.ADDL_COST || 0,
      COST_OF_PRODUCTION: header.COST_PRODUCTION || 0,
      STATUS: header.STATUS,
      PRODUCT_ID: header.PRODUCT_ID,
      PROD_QTY: header.PRODUCED_QTY || 0,
      UNIT_PRODUCT_COST: header.UNIT_COST || 0,

      PRODUCTION_TYPE: header.PRODUCTION_TYPE ?? 1,

      RawMaterials: [], // will be set below
    };

    // ================= RESTORE SELECTED IDs =================
    this.selectedItemId =
      Number(header.PRODUCT_ID) ||
      Number(this.productionJVFormData.PRODUCT_ID) ||
      0;

    this.selectedArticleProductionId =
      header.ARTICLE_PRODUCTION_ID ??
      this.EditingResponseData.ARTICLE_PRODUCTION_ID ??
      '';

    // Keep the product ID consistent
    this.productionJVFormData.PRODUCT_ID =
      this.selectedItemId;

    // Restore approval checkbox state
    this.isApproved =
      Number(this.productionJVFormData.STATUS) === 5;

    // ================= GRID DATA =================
    this.gridData = rawMaterials.map((item: any) => ({
      ID: item.ITEM_ID,
      // ITEM_ID: item.ITEM_ID,
      ITEM_CODE: item.ITEM_CODE,
      DESCRIPTION: item.DESCRIPTION,
      UOM: item.UOM,

      // BOM_QTY: Number(item.BOM_QTY) || 0,
      REQUIRED_QTY: Number(item.REQUIRED_QTY) || 0,
      USED_QTY: Number(item.USED_QTY) || 0,

      UNIT_COST: Number(item.UNIT_COST) || 0,
      // TOTAL_COST: Number(item.TOTAL_COST) || 0,
      QTY_AVAILABLE: Number(item.QTY_AVAILABLE) || 0,
      // derived / editable fields
      QUANTITY: Number(item.QUANTITY) || 0,
      COST: Number(item.UNIT_COST) || 0,
      AMOUNT: (Number(item.USED_QTY) || 0) * (Number(item.UNIT_COST) || 0),
    }));

    // ================= RECALCULATE TOTALS =================
    this.totalAmount = this.gridData.reduce(
      (sum: number, row: any) => sum + (row.AMOUNT || 0),
      0,
    );

    this.finalCost =
      this.totalAmount + (Number(this.productionJVFormData.ADDL_COST) || 0);

    this.unitProductCost =
      this.productionJVFormData.PROD_QTY > 0
        ? this.finalCost / this.productionJVFormData.PROD_QTY
        : 0;

    // ================= GRID REFRESH =================
    // setTimeout(() => {
    //   if (this.itemsGridRef?.instance) {
    //     this.itemsGridRef.instance.refresh();
    //   }
    // }, 200);

  }

  getPendingNo() {
    const payload = {
      TRANS_TYPE: 103,
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataservice.getDocNo(payload).subscribe((response: any) => {
      // this.pendingNo = response.PAYMENT_NO;
      this.productionJVFormData.DOC_NO = response.DOC_NO;
    });
  }

  get_ProductDropdown() {
    const payload = {
      NAME: 'ARTICLE',
      COMPANY_ID: this.selected_Company_id,
    };
    this.dataservice
      .getDropdownDataforProduct(payload)
      .subscribe((response: any) => {
        this.Article = response;
      });
  }

  get_Product_In_Article_Production() {
    const payload = {
      ARTICLE_ID: this.productionJVFormData.PRODUCT_ID,
    };
    this.dataservice
      .get_Product_In_Article_Production_Api(payload)
      .subscribe((response: any) => {
        this.gridData = response.Data;
      });
  }

  // onSave() {

  //   // =====================================================
  // //  VALIDATION 1: PRODUCT MUST BE SELECTED
  // // =====================================================
  // if (!this.productionJVFormData.PRODUCT_ID) {
  //   notify(
  //     {
  //       message: 'Please select a product',
  //       position: { at: 'top right', my: 'top right' },
  //     },
  //     'error',
  //     3000
  //   );
  //   return;
  // }

  // // =====================================================
  // //  VALIDATION 2: PRODUCT QUANTITY MUST BE ENTERED
  // // =====================================================
  // const prodQty = Number(this.productionJVFormData.PROD_QTY) || 0;
  // if (prodQty <= 0) {
  //   notify(
  //     {
  //       message: 'Please enter a product quantity',
  //       position: { at: 'top right', my: 'top right' },
  //     },
  //     'error',
  //     3000
  //   );
  //   return;
  // }
  //   //  VALIDATION: USED_QTY must be <= AVAILABLE_QTY
  // const invalidRow = this.gridData.find((item: any) => {
  //   const usedQty = Number(item.USED_QTY) || 0;
  //   const availableQty = Number(item.AVAILABLE_QTY) || 0; //  adjust field name if needed

  //   return usedQty > availableQty;
  // });

  // if (invalidRow) {
  //   notify(
  //     {
  //       message: 'Used Quantity cannot be greater than Available Quantity',
  //       position: { at: 'top right', my: 'top right' },
  //     },
  //     'error',
  //     4000
  //   );
  //   return; //  STOP SAVE
  // }

  //   const payload = {
  //     COMPANY_ID: this.selected_Company_id,
  //     FIN_ID: this.selected_fin_id,
  //     USER_ID: this.user_id,
  //     REMARKS: this.productionJVFormData.REMARKS,
  //     PRODUCTION_DATE: this.productionJVFormData.PRODUCTION_DATE,
  //     TOTAL_ITEM_COST: this.totalAmount,
  //     COST_OF_PRODUCTION: this.finalCost,
  //     UNIT_PRODUCT_COST: this.unitProductCost,
  //     REF_NO: this.productionJVFormData.REF_NO,
  //     ADDL_COST: this.additionalCost,
  //     PRODUCT_ID: this.productionJVFormData.PRODUCT_ID,
  //     PROD_QTY: this.productionJVFormData.PROD_QTY,
  //      PRODUCTION_TYPE: this.productionJVFormData.PRODUCTION_TYPE === 'ARTICLE' ? 1 : 2,
  //     RawMaterials: this.gridData,
  //   };
  //   console.log('Payload being sent:', payload);
  //   this.dataservice
  //     .Insert_Article_Production_Api(payload)
  //     .subscribe((res: any) => {
  //       console.log('Insert success:', res);
  //       this.resetForm();
  //       this.formClosed.emit();
  //       // reset + close only AFTER success
  //     });
  // }

  onSave() {
    // =====================================================
    // VALIDATION 1: PRODUCT MUST BE SELECTED
    // =====================================================
    if (!this.productionJVFormData.PRODUCT_ID) {
      notify('Please select a product', 'error', 3000);
      return;
    }

    // =====================================================
    // VALIDATION 2: PRODUCT QUANTITY
    // =====================================================
    const prodQty = Number(this.productionJVFormData.PROD_QTY) || 0;
    if (prodQty <= 0) {
      notify('Please enter a product quantity', 'error', 3000);
      return;
    }

    // =====================================================
    // VALIDATION 3: USED_QTY <= AVAILABLE_QTY
    // =====================================================
    // const invalidRow = this.gridData.find((item: any) => {
    //   const usedQty = Number(item.USED_QTY) || 0;
    //   const availableQty = Number(item.QTY_AVAILABLE) || 0;
    //   return usedQty > availableQty;
    // });

    // if (invalidRow) {
    //   notify(
    //     'Used Quantity cannot be greater than Available Quantity',
    //     'error',
    //     4000,
    //   );
    //   return;
    // }

    // =====================================================
    // VALIDATION: REQUIRED_QTY & USED_QTY must be <= AVAILABLE_QTY
    // =====================================================
    for (const item of this.gridData) {
      const requiredQty = Number(item.REQUIRED_QTY) || 0;
      const usedQty = Number(item.USED_QTY) || 0;
      const availableQty = Number(item.QTY_AVAILABLE) || 0;

      // Used Qty Validation
      if (usedQty > availableQty) {
        notify(
          {
            message: `Used Quantity cannot be greater than Available Quantity for ${item.DESCRIPTION}.`,
            position: { at: 'top right', my: 'top right' },
          },
          'error',
          4000,
        );
        return;
      }

      // Required Qty Validation
      if (requiredQty > availableQty) {
        notify(
          {
            message: `Required Quantity cannot be greater than Available Quantity for ${item.DESCRIPTION}.`,
            position: { at: 'top right', my: 'top right' },
          },
          'error',
          4000,
        );
        return;
      }
    }

    // =====================================================
    // PREPARE PAYLOAD
    // =====================================================
    const payload: any = {
      ID: this.isEditing ? this.productionJVFormData.ID : 0,
      COMPANY_ID: this.selected_Company_id,
      FIN_ID: this.selected_fin_id,
      USER_ID: this.user_id,
      REMARKS: this.productionJVFormData.REMARKS,
      PRODUCTION_DATE: this.formatDateForApi(
        this.productionJVFormData.PRODUCTION_DATE,
      ),
      TOTAL_ITEM_COST: this.totalAmount,
      COST_OF_PRODUCTION: this.finalCost,
      UNIT_PRODUCT_COST: this.unitProductCost,
      REF_NO: this.productionJVFormData.REF_NO,
      ADDL_COST: this.productionJVFormData.ADDL_COST,
      PRODUCT_ID: this.selectedItemId,
      ARTICLE_PRODUCTION_ID:
        this.selectedArticleProductionId ??
        this.productionJVFormData.ARTICLE_PRODUCTION_ID ??
        '',
      PROD_QTY: this.productionJVFormData.PROD_QTY,
      STATUS: this.productionJVFormData.STATUS ?? 1,
      PRODUCTION_TYPE: this.productionJVFormData.PRODUCTION_TYPE,
      IS_APPROVED: this.isApproved ? true : false,
      RawMaterials: this.gridData,
      // IS_APPROVED: this.isApproved,
    };

    // =====================================================
    // API CALL HELPERS
    // =====================================================
    const callInsertAPI = () => {
      this.dataservice.Insert_Article_Production_Api(payload).subscribe(() => {
        notify('Production saved successfully', 'success', 3000);
        this.resetForm();
        this.formClosed.emit();
      });
    };

    const callUpdateAPI = () => {
      this.dataservice.Update_Article_Production_Api(payload).subscribe(() => {
        notify('Production updated successfully', 'success', 3000);
        this.resetForm();
        this.formClosed.emit();
      });
    };

    const callCommitAPI = () => {
      const result = confirm(
        'Are you sure you want to APPROVE this production?',
        'Confirmation',
      );

      result.then((confirmed) => {
        if (confirmed) {
          this.dataservice
            .Commit_Article_Production_Api(payload)
            .subscribe(() => {
              notify('Production approved successfully', 'success', 3000);
              this.formClosed.emit();
            });
        }
      });
    };

    // =====================================================
    // FINAL DECISION LOGIC (STATUS DRIVEN)
    // =====================================================

    if (!this.isEditing) {
      // First-time insertion
      // if (payload.STATUS === 5) {
      //   callCommitAPI(); // Insert with approved status
      // } else {
      callInsertAPI(); // Insert without approval
      // }
      return;
    }

    if (payload.STATUS === 5) {
      callCommitAPI();
    } else {
      // ✅ Any other status → UPDATE
      callUpdateAPI();
    }
  }

  onApproveChanged(e: any) {
    this.isApproved = e.value;

    // STATUS logic
    this.productionJVFormData.STATUS = this.isApproved ? 5 : 1;

  }

  resetForm() {
    this.initAddForm();

    if (this.itemsGrid) {
      this.itemsGrid.instance.cancelEditData();
      this.itemsGrid.instance.refresh();
    }

  }
}
