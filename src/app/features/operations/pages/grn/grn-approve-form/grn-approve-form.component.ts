import {
    ChangeDetectorRef,
    Component,
    Input,
    OnChanges,
    OnInit,
    SimpleChanges
} from '@angular/core';
import notify from 'devextreme/ui/notify';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-grn-approve-form',
  templateUrl: './grn-approve-form.component.html',
  styleUrls: ['./grn-approve-form.component.scss'],
})
export class GrnApproveFormComponent implements OnInit, OnChanges {
  @Input() formdata: any;

  financialYeaDate!: string;
  selected_vat_id: any;
  sessionData: any;
  formatted_from_date!: string;
  selected_fin_id: any;
  selected_Company_id: any;
  costingMethodDataGrid: any;
  localCurrencyId: any;
  localCurrencySymbol: any;
  isCostPopUpOpened: boolean = false;
  formattedLocalNetAmount: any;
  LocalNetAmount: any;
  formattedNetAmount: any;
  updatedItems: any[] = [];
  supplierList: any;
  supplierId: number = 0;
  poDetails: any;
  storeList: any;
  poList: any;
  isGridBoxOpened = false;
  totalQuantity: any = 0;
  totalNetAmount: any = 0;
  cwidth: any = 'auto';
  today!: Date;
  filteredPOList: any;
  currencySymbol: any;
  dynamicColumns: any;
  landedCostDropDown: any;
  landedCostList: any;
  width: any;
  costData: any = {
    ID: '',
    DESCRIPTION: '',
    CURRENCY: '',
    RATE: '',
    TOTAL: '',
  };

  grnData: any = {
    GRN_DATE: new Date(),
    COMPANY_ID: 0,
    USER_ID: 1,
    STORE_ID: '',
    PO_ID: '',
    SUPP_ID: '',
    NET_AMOUNT: 0,
    TOTAL_COST: 0,
    SUPP_GROSS_AMOUNT: 0,
    SUPP_NET_AMOUNT: '',
    EXCHANGE_RATE: 0,
    NARRATION: '',
    PO_NO: '',
    GRN_NO: 0,
    STORE_NAME: '',
    SUPPPLIER_NAME: '',
    STATUS: '',
    CURRENCY_ID: 0,
    CURRENCY_SYMBOL: '',

    GRNDetails: [
      {
        ID: 0,
        COMPANY_ID: 0,
        STORE_ID: 0,
        PO_DETAIL_ID: 0,
        GRN_ID: 0,
        ITEM_ID: 0,
        QUANTITY: 0,
        RATE: 0,
        AMOUNT: 0,
        INVOICE_QTY: 0,
        DISC_PERCENT: 0,
        COST: 0,
        SUPP_PRICE: 0,
        SUPP_AMOUNT: 0,
        RETURN_QTY: 0,
        UOM_PURCH: '',
        UOM: '',
        UOM_MULTIPLE: 0,
        STORE_NAME: '',
        ITEM_NAME: '',
        ITEM_CODE: '',
        PO_QUANTITY: 0,
        GRN_QUANTITY: 0,
      },
    ],
    GRN_Item_Cost: [
      {
        ID: 0,
        GRN_ID: 0,
        STORE_ID: 0,
        ITEM_ID: 0,
        COST_ID: 0,
        AMOUNT: 0,
        DESCRIPTION: '',
        IS_LOCAL_CURRENCY: false,
        IS_FIXED_AMOUNT: false,
      },
    ],
    GRN_Cost: [
      {
        ID: 0,
        STORE_ID: 0,
        GRN_ID: 0,
        COST_ID: 0,
        PERCENT: '',
        AMOUNT_FC: 0,
        AMOUNT: 0,
        VALUE: 0,
        DESCRIPTION: '',
        IS_LOCAL_CURRENCY: false,
        IS_FIXED_AMOUNT: false,
      },
    ],
  };

  newGrnData = this.grnData;
  demoArray: any[] = [];
  // purchaseOrderDataSource:any = [
  //     PO_NO: 'PO12345',
  //     PO_DATE: '2025-01-01',
  //     SUPPLIER: 'Supplier 1'
  //   },
  //     PO_NO: 'PO12346',
  //     PO_DATE: '2025-01-02',
  //     SUPPLIER: 'Supplier 2'
  //   },
  //     PO_NO: 'PO12347',
  //     PO_DATE: '2025-01-03',
  //     SUPPLIER: 'Supplier 3'

  selectedPONo: any;

  constructor(
    private service: DataService,
    private ref: ChangeDetectorRef,
  ) {
    const settingsData = sessionStorage.getItem('settings');
    const data = settingsData ? JSON.parse(settingsData) : null;
    // Access CURRENCY_ID
    this.localCurrencyId = data ? data.CURRENCY_ID : null;
    this.localCurrencySymbol = data ? data.CURRENCY_SYMBOL : null;
  }

  getNewGrnData = () => {
    const prepared = this.preparePayload(); // all rows from poDetails

    // Merge edits from demoArray into prepared.GRNDetails
    const mergedDetails = prepared.GRNDetails.map((row: any) => {
      const editedRow = this.demoArray?.find(
        (demo: any) => demo.ITEM_ID === row.ITEM_ID,
      );
      return editedRow ? { ...row, ...editedRow } : row; // overwrite if edited
    });

    return {
      ...prepared,
      FIN_ID:this.selected_fin_id,
      GRNDetails: mergedDetails, //  full list with edits merged
      GRN_DATE: new Date(), //  override with current date
    };
  };

  preparePayload() {
    this.newGrnData.GRNDetails = this.poDetails.map((item: any) => ({
      ID: item.ID || 0,
      COMPANY_ID: this.selected_Company_id,
      STORE_ID: this.newGrnData.STORE_ID,
      PO_DETAIL_ID: item.PO_DETAIL_ID,
      GRN_ID: this.newGrnData.ID || 0,
      ITEM_ID: item.ITEM_ID,
      FIN_ID:this.selected_fin_id,
      QUANTITY: Number(item.PO_QUANTITY),
      RATE: Number(item.RATE),
      AMOUNT: Number(item.AMOUNT || 0),
      INVOICE_QTY: 0,
      DISC_PERCENT: Number(item.DISC_PERCENT),
      COST: Number(item.COST || 0),
      SUPP_PRICE: Number(item.SUPP_PRICE),
      SUPP_AMOUNT: Number(item.SUPP_AMOUNT || 0),
      RETURN_QTY: 0,
      UOM_PURCH: item.UOM_PURCH,
      UOM: item.UOM,
      UOM_MULTIPLE: Number(item.UOM_MULTIPLE),
      STORE_NAME: item.STORE_NAME,
      ITEM_NAME: item.ITEM_NAME,
      ITEM_CODE: item.ITEM_CODE,
      PO_QUANTITY: Number(item.PO_QUANTITY),
      GRN_QUANTITY: Number(item.RECEIVED_QTY || 0),
      RECEIVED_QTY: Number(item.RECEIVED_QTY || 0),
    }));

    // Refresh costs
    this.onCostContentReady(null);

    return this.newGrnData;
  }

  highlightEditableColumns(event: any) {
    if (event.rowType === 'data' && event.column.allowEditing) {
      // Apply a custom style for editable cells
      event.cellElement.style.backgroundColor = '#130452ff'; // Soft yellow background
      event.cellElement.style.color = '#dfddd9ff'; // Dark yellow text
      event.cellElement.style.fontWeight = 'bold';
    }
  }

  sesstion_Details() {
    this.sessionData = JSON.parse(sessionStorage.getItem('savedUserData') || '{}');

    this.selected_Company_id = this.sessionData.SELECTED_COMPANY.COMPANY_ID;

    this.newGrnData.COMPANY_ID = this.selected_Company_id;
    this.selected_fin_id = this.sessionData.FINANCIAL_YEARS[0].FIN_ID;

    const sessionYear = this.sessionData.FINANCIAL_YEARS;
    this.financialYeaDate = sessionYear[0].DATE_FROM;
    this.newGrnData.FIN_ID = this.selected_fin_id; // <-- Add this

    this.formatted_from_date = this.financialYeaDate;

    this.selected_vat_id = this.sessionData.VAT_ID;
  }

  getPODetails(poId: any) {
    this.service
      .getGrnPoDetails(poId, this.selected_Company_id)
      .subscribe((res: any) => {
        this.poDetails = res.Podetails.map((item: any, index: number) => ({
          ...item,
          SL_NO: index + 1, // Add SL_NO property dynamically
          QTY_TO_RECEIVE: item.PO_QUANTITY - item.RETURN_QTY_QTY,
          SUPP_PRICE: item.SUPP_PRICE.toFixed(2),
        }));
      });
    this.newGrnData.SUPP_GROSS_AMOUNT = this.poDetails[0].SUPP_GROSS_AMOUNT;
    this.newGrnData.SUPP_NET_AMOUNT = this.poDetails[0].SUPP_NET_AMOUNT;
  }

  onStoreValueChanged(e: any) {
    const storeid = e.value;
    this.service
      .getPendingPo(storeid, this.supplierId, this.selected_Company_id)
      .subscribe((res: any) => {
        this.poList = res.data;
        this.filteredPOList = [...this.poList];
      });
  }
  //     // If no supplier is selected, reset the list to all purchase orders
  //     // Filter the purchase order list based on the selected supplier ID
  getSupplierData() {
    this.service.getDropdownData('SUPPLIER').subscribe((res) => {
      this.supplierList = res;
    });
  }

  getStoreData() {
    this.service.getDropdownData('STORE').subscribe((res) => {
      this.storeList = res;
    });
  }

  updateCell(event: any) {
    const updatedRow = { ...event.oldData, ...event.data };
    const updatedData = event.data; // Get the updated data

    // Ensure demoArray is initialized
    if (!Array.isArray(this.demoArray)) {
      this.demoArray = [];
    }

    const index = this.demoArray.findIndex(
      (item) =>
        item.ITEM_ID === updatedData.ITEM_ID &&
        item.PO_DETAIL_ID === updatedData.PO_DETAIL_ID,
    );
    const enrichedData = {
      ...updatedData,
      ITEM_NAME: updatedRow.DESCRIPTION || updatedData.DESCRIPTION || '', // or whatever the field is
      STORE_NAME: updatedRow.STORE_NAME || updatedData.STORE_NAME || '',
      AMOUNT: (updatedRow.RECEIVED_QTY || 0) * (updatedRow.PRICE || 0),
      SUPP_AMOUNT:
        (updatedRow.RECEIVED_QTY || 0) * (updatedRow.SUPP_PRICE || 0),
    };

    //   ...updatedRow, // full row data
    //   ITEM_NAME: updatedRow.DESCRIPTION ?? '',
    //   STORE_NAME: updatedRow.STORE_NAME ?? '',
    //   AMOUNT:
    //     (Number(updatedRow.RECEIVED_QTY) || 0) *
    //   SUPP_AMOUNT:
    //     (Number(updatedRow.RECEIVED_QTY) || 0) *

    if (index > -1) {
      // Update existing entry
      this.demoArray[index] = { ...this.demoArray[index], ...enrichedData };
    } else {
      // Push new entry
      this.demoArray.push({ ...enrichedData });
    }

    if ('RECEIVED_QTY' in updatedData) {
      const receivedQty = Number(updatedData.RECEIVED_QTY);
      const uomMultiple = Number(updatedRow.UOM_MULTIPLE);
      const price = Number(updatedRow.SUPP_PRICE);
      const localprice = Number(updatedRow.PRICE);
      const qtyToReceive = Number(updatedRow.QTY_TO_RECEIVE);

      if (receivedQty > qtyToReceive) {
        // Show a notification if the condition is met

        notify(
          {
            message: "Qty received can't be higher than qty pending",
            position: { at: 'top right', my: 'top right' },
          },
          'error',
          2000,
        );

        // Optionally reset the RECEIVED_QTY field or prevent further processing
        updatedRow.RECEIVED_QTY = ''; // Reset to QTY_TO_RECEIVE value

        return; // Exit the function to prevent further processing
      }

      const baseUnitValue = receivedQty / uomMultiple; // Convert to base unit
      // Format the QTY_BASE_UNIT as "<calculated value> <UOM>"
      updatedRow.QTY_BASE_UNIT = `${baseUnitValue} ${updatedRow.UOM}`;
      // Calculate the amount
      updatedRow.SUPP_AMOUNT = (receivedQty * price).toFixed(2); // Format to 2 decimal places

      updatedRow.AMOUNT = (receivedQty * localprice).toFixed(2); // Format to 2 decimal places

      // 🔑 Find and replace in poDetails
      const idx = this.poDetails.findIndex(
        (r: any) =>
          r.PO_DETAIL_ID === updatedRow.PO_DETAIL_ID &&
          r.ITEM_ID === updatedRow.ITEM_ID,
      );

      if (idx > -1) {
        this.poDetails[idx] = { ...this.poDetails[idx], ...updatedRow };
        this.poDetails = [...this.poDetails]; // force Angular to detect change
      }

      this.totalQuantity = this.poDetails.reduce((sum: any, item: any) => {
        return sum + Number(item.RECEIVED_QTY || 0);
      }, 0);

      this.newGrnData.NET_AMOUNT = this.poDetails
        .reduce((sum: any, item: any) => {
          return sum + Number(item.AMOUNT || 0);
        }, 0)
        .toFixed(2); // Ensure the total is also formatted with 2 decimal places
      this.LocalNetAmount = this.poDetails
        .reduce((sum: any, item: any) => {
          return sum + Number(item.AMOUNT || 0);
        }, 0)
        .toFixed(2); // Ensure the total is also formatted with 2 decimal places

      this.newGrnData.SUPP_NET_AMOUNT = this.poDetails
        .reduce((sum: any, item: any) => {
          return sum + Number(item.SUPP_AMOUNT || 0);
        }, 0)
        .toFixed(2); // Ensure the total is also formatted with 2 decimal places

      this.formattedLocalNetAmount = `${this.newGrnData.NET_AMOUNT}`;

      this.formattedNetAmount = `${this.newGrnData.SUPP_NET_AMOUNT}`;

      // Update costingMethodDataGrid for rows with CURRENCY as 'USD %'
      this.costingMethodDataGrid = this.costingMethodDataGrid.map((row: any) => {
        if (row.CURRENCY.includes('%')) {
          row.TOTAL = ((this.LocalNetAmount * row.RATE) / 100).toFixed(2);
        }
        return row;
      });

      let totalCost = Number(updatedRow.AMOUNT);

      // Reflect costingMethodDataGrid's Description data
      this.poDetails = this.poDetails.map((item: any) => {
        let sumCost = 0; // Initialize sumCost for the current row

        this.costingMethodDataGrid.forEach((costItem: any) => {
          const proportionalValue =
            (Number(item.AMOUNT) / Number(this.LocalNetAmount)) *
            Number(costItem.TOTAL);

          // Add the proportional value to the item's respective field
          item[costItem.DESCRIPTION.toUpperCase()] =
            proportionalValue.toFixed(2);

          // Accumulate the proportional value in sumCost
          sumCost += proportionalValue;

        });

        // Add the total cost (sumCost + AMOUNT) to the item
        const totalCost = (Number(item.AMOUNT) + sumCost).toFixed(2);
        // Ensure RECEIVED_QTY is greater than zero to avoid division by zero
        if (Number(item.RECEIVED_QTY) > 0) {
          item.UNIT_COST = (
            Number(totalCost) / Number(item.RECEIVED_QTY)
          ).toFixed(2);
        } else {
          item.UNIT_COST = '0.00'; // Default value if RECEIVED_QTY is zero or undefined
        }

        return item;
      });

      // Add the updated row to the array of updated items
      const existingIndex = this.updatedItems.findIndex(
        (item) => item.SL_NO === updatedRow.SL_NO,
      );

      if (existingIndex > -1) {
        // Update the existing row in the array
        this.updatedItems[existingIndex] = { ...updatedRow };
      } else {
        // Add the new row to the array
        this.updatedItems.push({ ...updatedRow });
      }

      const bindedData = this.updatedItems.map((item) => ({
        COMPANY_ID: this.selected_Company_id, // Static value or dynamically set if needed
        STORE_ID: this.newGrnData.STORE_ID,
        PO_DETAIL_ID: item.PO_DETAIL_ID,
        ITEM_ID: item.ITEM_ID,
        QUANTITY: Number(item.RECEIVED_QTY),
        RATE: Number(item.PRICE),
        // SUPP_AMOUNT: Number(item.LOCAL_AMOUNT),
        AMOUNT: Number(item.PRICE * item.RECEIVED_QTY),
        DISC_PERCENT: Number(item.DISC_PERCENT),

        SUPP_PRICE: Number(item.SUPP_PRICE),
        SUPP_AMOUNT: Number(item.RECEIVED_QTY * item.SUPP_PRICE),
        UOM_PURCH: item.UOM_PURCH,
        UOM: item.UOM,
        COST: item.UNIT_COST,
      }));

      // Ensure GRNDetail is initialized as an array if not already
      // if (!Array.isArray(this.newGrnData.GRNDetails)) {
      //   this.newGrnData.GRNDetails = [];
      // }

      // Add only unique items to GRNDetail
      bindedData.forEach((item) => {
        const isDuplicate = this.newGrnData.GRNDetails.some(
          (existingItem: any) =>
            existingItem.PO_DETAIL_ID === item.PO_DETAIL_ID &&
            existingItem.ITEM_ID === item.ITEM_ID,
        );

        if (!isDuplicate) {
          this.newGrnData.GRNDetails.push(item);
        }
      });

      //     // Check if the item already exists in PoDetails
      //   const detailItemIndex = this.grnData.GRNDetails.findIndex(
      //     (detailItem: any) => detailItem.ITEM_ID === bindedData.ITEM_ID
      // );

      // if (detailItemIndex !== -1) {
      //     // If item already exists in PoDetails, update it
      //     this.poData.PoDetails[detailItemIndex] = { ...detailItem };
      // } else {
      //     // If item does not exist, add it to PoDetails
      //     this.poData.PoDetails.push({ ...detailItem });
      // }

      // Add GRN_Item_Cost
      if (!Array.isArray(this.newGrnData.GRN_Item_Cost)) {
        this.newGrnData.GRN_Item_Cost = [];
      }

      this.costingMethodDataGrid.forEach((costItem: any) => {
        // Calculate the proportional value for the cost item
        const proportionalValue =
          (Number(updatedRow.AMOUNT) / Number(this.LocalNetAmount)) *
          Number(costItem.TOTAL);

        // Create the cost data object
        const costData = {
          STORE_ID: this.newGrnData.STORE_ID,
          COST_ID: costItem.ID, // Use the DESCRIPTION field for COST_ID
          ITEM_ID: updatedRow.ITEM_ID,
          SUPP_AMOUNT: proportionalValue.toFixed(2), // Use the calculated proportional value for AMOUNT
        };

        // Check for duplicates before adding to GRN_Item_Cost
        const isDuplicate = this.newGrnData.GRN_Item_Cost.some(
          (existingCost: any) =>
            existingCost.STORE_ID === costData.STORE_ID &&
            existingCost.COST_ID === costData.COST_ID &&
            existingCost.ITEM_ID === costData.ITEM_ID,
        );

        if (!isDuplicate) {
          this.newGrnData.GRN_Item_Cost.push(costData);
        }
      });

    }

    this.newGrnData.GRNDetails = {
      ID: updatedData.ID,
      COMPANY_ID: updatedData.COMPANY_ID,
      STORE_ID: updatedData.STORE_ID || 0,
      PO_DETAIL_ID: updatedData.PO_DETAIL_ID || 0,
      GRN_ID: 0,
      ITEM_ID: updatedData.ITEM_ID || 0,
      QUANTITY: Number(updatedData.RECEIVED_QTY || 0),
      RATE: Number(updatedData.PRICE || 0),
      // LOCAL_AMOUNT: Number(updatedData.LOCAL_AMOUNT || 0),
      AMOUNT: Number(updatedData.AMOUNT || 0),
      INVOICE_QTY: 0,
      DISC_PERCENT: Number(updatedData.DISC_PERCENT || 0),
      COST: Number(updatedData.UNIT_COST || 0),
      SUPP_PRICE: Number(updatedData.SUPP_PRICE || 0),
      SUPP_AMOUNT: Number(updatedData.SUPP_AMOUNT || 0),
      RETURN_QTY: 0,
      UOM_PURCH: updatedData.UOM_PURCH || '',
      UOM: updatedData.UOM || '',
      UOM_MULTIPLE: Number(updatedData.UOM_MULTIPLE || 1),
      STORE_NAME: updatedData.STORE_NAME || '',
      ITEM_NAME: updatedData.DESCRIPTION || '',
      ITEM_CODE: updatedData.ITEM_CODE || '',
      PO_QUANTITY: Number(updatedData.QUANTITY || 0),
      GRN_QUANTITY: Number(updatedData.GRN_QTY || 0),
    };

  }
  getLandedCostDropDownData() {
    this.service.getDropdownData('LANDED_COST').subscribe((res: any[]) => {
      const landedCostDropDown = res;

      // Filter out COST_IDs that already exist in this.newGrnData.GRN_Cost
      const existingCostIds = this.newGrnData.GRN_Cost.map(
        (cost: any) => cost.COST_ID,
      );

      // Filter the data from formdata.GRN_Cost excluding the COST_IDs already present in newGrnData.GRN_Cost
      const filteredGRNCost = landedCostDropDown.filter(
        (cost: any) => !existingCostIds.includes(cost.ID),
      );

      this.landedCostDropDown = filteredGRNCost;

    });
  }

  onCostDropdownValueChanged(e: any) {
    const id = e.value; // Get the selected ID
    const selectedCost = this.landedCostList.find((cost: any) => cost.ID === id); // Find the cost by ID

    if (selectedCost) {

      this.costData.ID = id;

      this.costData.DESCRIPTION = selectedCost.DESCRIPTION;

      const baseCurrency = selectedCost.IS_LOCAL_CURRENCY
        ? this.localCurrencySymbol
        : this.currencySymbol;

      this.costData.CURRENCY = selectedCost.IS_FIXED_AMOUNT
        ? baseCurrency
        : `${baseCurrency} %`;

      // Bind the value to costRate based on IS_FIXED_AMOUNT
      this.costData.RATE = selectedCost.VALUE;

      this.costData.TOTAL = selectedCost.IS_FIXED_AMOUNT
        ? this.costData.RATE
        : ((this.newGrnData.NET_AMOUNT * this.costData.RATE) / 100) | 0;
    } else {
    }
  }

  saveCost(popupId: string) {

    // Check if costData is valid and contains necessary fields
    if (this.costData && this.costData.ID && this.costData.DESCRIPTION) {
      const popupElement = document.querySelector(`#${popupId}`) as HTMLElement;
      const popupRect = popupElement?.getBoundingClientRect();

      // Check if the costData already exists in costingMethodDataGrid
      const isExistingCost = this.costingMethodDataGrid.some(
        (cost: any) => cost.DESCRIPTION === this.costData.DESCRIPTION,
      );

      if (isExistingCost) {
        // Show notification if the cost already exists
        // notify({
        //   message: `"${this.costData.DESCRIPTION}" already exists.`,
        //   type: "warning",
        //   position: {
        //     my: "top",
        //     at: "top",
        //     of: popupRect.top
        //   },
        // });
        notify(
          {
            message: `${this.costData.DESCRIPTION} already exists.`,
            position: { at: 'top right', my: 'top right' },
          },
          'error',
          2000,
        );
        return; // Exit the function
      }

      // Add the costData to costingMethodDataGrid
      this.costingMethodDataGrid.push({
        COST_ID: this.costData.ID,
        DESCRIPTION: this.costData.DESCRIPTION,
        CURRENCY: this.costData.CURRENCY,
        RATE: this.costData.RATE,
        TOTAL: this.costData.TOTAL,
      });

      // Check if the description already exists in dynamicColumns
      const existingDescriptions = this.dynamicColumns.map(
        (col: any) => col.dataField,
      );

      // Push only new descriptions to dynamicColumns
      if (!existingDescriptions.includes(this.costData.DESCRIPTION)) {
        this.dynamicColumns.push({
          dataField: this.costData.DESCRIPTION.toUpperCase(), // Use the unique description as the dataField
          caption: this.costData.DESCRIPTION.toUpperCase(), // Set the caption as the description
          allowEditing: false,
          width: 100,
          alignment: 'right',
        });
      }

      // Add only the last added cost to updatedItem
      const lastAddedCost =
        this.costingMethodDataGrid[this.costingMethodDataGrid.length - 1];
      if (lastAddedCost) {
        const key = lastAddedCost.DESCRIPTION.toUpperCase(); // Standardize key
        this.poDetails = this.poDetails.map((item: any) => {
          const updatedItem = { ...item };

          // Calculate the value dynamically for the last added cost
          updatedItem[key] =
            (updatedItem.AMOUNT / this.newGrnData.NET_AMOUNT) *
            lastAddedCost.RATE;

          // Update the total cost for the item
          const sumCost = this.costingMethodDataGrid.reduce((sum: any, costItem: any) => {
            const costKey = costItem.DESCRIPTION.toUpperCase();
            return sum + (Number(updatedItem[costKey]) || 0);
          }, 0);

          updatedItem.TOTAL_COST = (Number(item.AMOUNT) + sumCost).toFixed(2);

          // Ensure QTY_RECEIVED is greater than zero to avoid division by zero
          if (Number(item.QUANTITY) > 0) {
            updatedItem.COST = (
              Number(updatedItem.TOTAL_COST) / Number(item.QUANTITY)
            ).toFixed(2);
          } else {
            updatedItem.COST = '0.00'; // Default value if QTY_RECEIVED is zero or undefined
          }

          return updatedItem;
        });
      }

      // Optionally, reset costData if needed
      this.costData = {};
      this.isCostPopUpOpened = false;

      this.ref.detectChanges();
    } else {
      console.error(
        'Invalid costData. Ensure all required fields are populated.',
      );
    }
  }

  onCostContentReady(e: any) {

    // Create GRN_Cost based on the landedCost
    const grnCost = this.costingMethodDataGrid.map((landedCost: any) => {
       // or use landedCost.COST_ID if available
      const STORE_ID = this.newGrnData.STORE_ID; // Assuming STORE_ID is available in newGrnData
      let PERCENT = 0;
      let AMOUNT = 0;
      let AMOUNT_FC = 0;

      // If IS_FIXED_AMOUNT is false, use VALUE as PERCENT
      if (!landedCost.IS_FIXED_AMOUNT) {
        PERCENT = landedCost.RATE;
        if (landedCost.IS_LOCAL_CURRENCY) {
          AMOUNT = landedCost.RATE; // Store in AMOUNT if IS_LOCAL_CURRENCY is true
          AMOUNT_FC = 0; // No foreign currency amount
        } else {
          AMOUNT_FC = landedCost.RATE; // Store in AMOUNT_FC if IS_LOCAL_CURRENCY is false
          AMOUNT = 0; // No local currency amount
        }
      } else {
        // If IS_FIXED_AMOUNT is true, store VALUE in AMOUNT and AMOUNT_FC based on IS_LOCAL_CURRENCY
        if (landedCost.IS_LOCAL_CURRENCY) {
          AMOUNT = landedCost.RATE; // Store in AMOUNT if IS_LOCAL_CURRENCY is true
          AMOUNT_FC = 0; // No foreign currency amount
        } else {
          AMOUNT_FC = landedCost.RATE; // Store in AMOUNT_FC if IS_LOCAL_CURRENCY is false
          AMOUNT = 0; // No local currency amount
        }
      }

      return {
        STORE_ID: STORE_ID,
        COST_ID: landedCost.COST_ID, // Assuming COST_ID is available in landedCost data
        PERCENT: PERCENT,
        AMOUNT_FC: AMOUNT_FC.toFixed(2), // Format AMOUNT_FC as needed
        AMOUNT: AMOUNT.toFixed(2), // Format AMOUNT as needed
      };
    });

    // Update this.newGrnData.GRN_Cost with grnCost
    grnCost.forEach((newCost: any) => {
      const existingIndex = this.newGrnData.GRN_Cost.findIndex(
        (cost: any) => cost.COST_ID === newCost.COST_ID,
      );

      if (existingIndex > -1) {
        // Update the existing entry
        this.newGrnData.GRN_Cost[existingIndex] = {
          ...this.newGrnData.GRN_Cost[existingIndex],
          ...newCost, // Overwrite with new data
        };
      } else {
        // Add as a new entry
        this.newGrnData.GRN_Cost.push(newCost);
      }
    });

    this.newGrnData.GRNDetails.forEach((detail: any) => {
      // Find the matching entry in poDetails
      const matchingPoDetail = this.poDetails.find(
        (poDetail: any) => poDetail.ITEM_ID === detail.ITEM_ID,
      );

      if (matchingPoDetail) {
        // Update COST in GRNDetails with the COST from poDetails
        detail.COST = matchingPoDetail.COST;
      }
    });

    // Log the final GRN_Cost array for debugging

  }

  onGrnContentReady(e: any): void {

    if (this.costingMethodDataGrid && this.poDetails) {
      this.costingMethodDataGrid.forEach((costingRow: any) => {
        // Extract the description from costingMethodDataGrid
        const description = costingRow.DESCRIPTION.toUpperCase();

        // Filter all matching rows in poDetails using the description
        const matchingRows = this.poDetails.filter((poRow: any) =>
          Object.keys(poRow).some((key) => key.toUpperCase() === description),
        );

        if (matchingRows.length > 0) {
          matchingRows.forEach((matchingRow: any) => {
            // Find the existing entry in GRN_Item_Cost using the description heading
            const existingEntry = this.newGrnData.GRN_Item_Cost.find(
              (item: any) =>
                item.DESCRIPTION.toUpperCase() === description &&
                item.ITEM_ID === matchingRow.ITEM_ID, // Match with the description heading
            );

            if (existingEntry) {
              // Update the existing entry with new data
              existingEntry.STORE_ID = this.newGrnData.STORE_ID;
              existingEntry.COST_ID = costingRow.COST_ID; // Use COST_ID from costingMethodDataGrid
              existingEntry.ITEM_ID = matchingRow.ITEM_ID; // Update ITEM_ID
              existingEntry.AMOUNT = matchingRow[description]; // Update AMOUNT using the description key
            } else {
              console.warn(
                `No existing entry found in GRN_Item_Cost for DESCRIPTION: ${description}`,
              );

              this.newGrnData.GRN_Item_Cost.push({
                DESCRIPTION: description,
                STORE_ID: this.newGrnData.STORE_ID,
                COST_ID: costingRow.COST_ID,
                ITEM_ID: matchingRow.ITEM_ID, // Add ITEM_ID from the matching row
                AMOUNT: matchingRow[description],
              });

            }
          });
        } else {
        }
      });

    } else {
      console.warn('Data sources are not available.');
    }
  }

  getTotalQuantity(): any {
    return this.poDetails.reduce(
      (total: any, item: any) => total + (item.QUANTITY || 0),
      0,
    );
  }

  ngOnInit(): void {
    this.getSupplierData();
    this.getStoreData();
    this.sesstion_Details();
    // this.getPurchaseOrderList();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.formdata && changes.formdata.currentValue) {

      this.currencySymbol = this.formdata.CURRENCY_SYMBOL;

      this.today = this.formdata.GRN_DATE;

      this.cwidth = '100';

      this.newGrnData = { ...this.formdata };

      this.newGrnData.GRNDetails = this.formdata.GRNDetails;

      this.newGrnData.GRN_Item_Cost = this.formdata.GRN_Item_Cost;

      this.newGrnData.GRN_Cost = this.formdata.GRN_Cost;

      this.service.getLandedcostData().subscribe((res) => {
        this.landedCostList = res;
      });

      this.getLandedCostDropDownData();

      this.formattedNetAmount = `${this.newGrnData.SUPP_NET_AMOUNT}`;

      this.formattedLocalNetAmount = `${this.newGrnData.NET_AMOUNT}`;

      this.costingMethodDataGrid = this.formdata.GRN_Cost.map((cost: any) => ({
        ...cost,
        TOTAL: cost.IS_FIXED_AMOUNT
          ? cost.VALUE
          : ((this.newGrnData.NET_AMOUNT * cost.VALUE) / 100).toFixed(2), // Calculate TOTAL
        CURRENCY: cost.IS_FIXED_AMOUNT
          ? cost.IS_LOCAL_CURRENCY
            ? this.localCurrencySymbol
            : this.currencySymbol
          : `${
              cost.IS_LOCAL_CURRENCY
                ? this.localCurrencySymbol
                : this.currencySymbol
            } %`,

        RATE: cost.VALUE,
      }));

      this.poDetails = this.newGrnData.GRNDetails.map((item: any, index: any) => ({
        ...item,
        SL_NO: index + 1, // Add SL_NO starting from 1
        QTY_TO_RECEIVE: item.PO_QUANTITY - item.GRN_QUANTITY,
        SUPP_PRICE: item.SUPP_PRICE.toFixed(2),
        QTY_BASE_UNIT: `${item.RECEIVED_QTY / item.UOM_MULTIPLE} ${item.UOM}`,
        DESCRIPTION: item.ITEM_NAME,
      }));

      this.poDetails = this.processPoDetails(
        this.poDetails,
        this.newGrnData.GRN_Item_Cost,
      );

      this.totalQuantity = this.poDetails.reduce((sum: any, item: any) => {
        return sum + Number(item.QUANTITY || 0);
      }, 0);

      this.newGrnData.NET_AMOUNT = this.poDetails
        .reduce((sum: any, item: any) => {
          return sum + Number(item.AMOUNT || 0);
        }, 0)
        .toFixed(2);

      this.newGrnData.GRNDetails = this.poDetails.map((item: any) => ({
        ID: item.ID,
        COMPANY_ID: this.selected_Company_id, // Static value or dynamically set if needed
        STORE_ID: this.newGrnData.STORE_ID,
        PO_DETAIL_ID: item.PO_DETAIL_ID,
        ITEM_ID: item.ITEM_ID,
        QUANTITY: Number(item.QUANTITY),
        RATE: Number(item.RATE),
        AMOUNT: parseFloat(item.AMOUNT),

        DISC_PERCENT: Number(item.DISC_PERCENT),

        SUPP_PRICE: Number(item.SUPP_PRICE),
        SUPP_AMOUNT: Number(item.SUPP_AMOUNT),

        UOM_PURCH: item.UOM_PURCH,
        UOM: item.UOM,
        COST: item.COST,
      }));

      this.newGrnData.GRNDetails = this.poDetails.map((item: any) => ({
        ID: item.ID,
        COMPANY_ID: this.selected_Company_id,
        STORE_ID: this.newGrnData.STORE_ID,
        PO_DETAIL_ID: item.PO_DETAIL_ID,
        ITEM_ID: item.ITEM_ID,
        QUANTITY: Number(item.QUANTITY),
        RATE: Number(item.RATE),
        AMOUNT: parseFloat(item.AMOUNT),

        DISC_PERCENT: Number(item.DISC_PERCENT),

        SUPP_PRICE: Number(item.SUPP_PRICE),
        SUPP_AMOUNT: Number(item.SUPP_AMOUNT),

        UOM_PURCH: item.UOM_PURCH,
        UOM: item.UOM,
        COST: item.COST,

        // Add these missing fields back
        ITEM_NAME: item.ITEM_NAME || item.DESCRIPTION || '',
        ITEM_CODE: item.ITEM_CODE || '',
        STORE_NAME: item.STORE_NAME || '',
        PO_QUANTITY: item.PO_QUANTITY || 0,
        GRN_QUANTITY: item.GRN_QUANTITY || 0,
        UOM_MULTIPLE: item.UOM_MULTIPLE || 1,
      }));

      const data = this.getNewGrnData();

      // Step 1: Get unique DESCRIPTION values
      const uniqueDescriptions = Array.from(
        new Set(
          this.newGrnData.GRN_Item_Cost.map((cost: any) =>
            cost.DESCRIPTION.toUpperCase(),
          ),
        ),
      );

      // Step 2: Generate dynamic columns based on unique DESCRIPTION values
      this.dynamicColumns = uniqueDescriptions.map((description) => ({
        dataField: description, // Use the unique description as the dataField
        caption: description, // Set the caption as the description
        allowEditing: false,
        width: 100,
        alignment: 'right',
      }));

    }
  }

  getCostsForItem(itemId: string) {
    const data = this.newGrnData.GRN_Item_Cost.filter(
      (cost: any) => cost.ITEM_ID === itemId,
    );
    return data;
  }

  processPoDetails(poDetails: any[], grnItemCost: any[]) {
    console.table(poDetails);
    console.table(grnItemCost);

    // Iterate through poDetails and add cost fields dynamically
    const updatedPoDetails = poDetails.map((poDetail) => {
      // Find matching costs for the ITEM_ID
      const itemCosts = grnItemCost.filter(
        (cost) => cost.ITEM_ID === poDetail.ITEM_ID,
      );

      // Add cost fields dynamically
      itemCosts.forEach((cost) => {
        poDetail[cost.DESCRIPTION.toUpperCase()] = cost.AMOUNT;
      });

      return poDetail;
    });

    console.table(updatedPoDetails); // Log the updated poDetails here

    return updatedPoDetails; // Return the updated array
  }

  openCostPopup() {
    this.isCostPopUpOpened = true;
  }

  onCostingGridValueChanged(event: any): void {
    const updatedRow = event.data; // The row being edited
    const rate = Number(updatedRow.RATE); // New rate value

    // Check if the CURRENCY contains '%' and calculate TOTAL accordingly
    if (updatedRow.CURRENCY && updatedRow.CURRENCY.includes('%')) {
      updatedRow.TOTAL = (
        (Number(this.newGrnData.NET_AMOUNT || 1) * rate) /
        100
      ).toFixed(2);
    } else {
      updatedRow.TOTAL = rate;
    }

    // Update the poDetails data grid
    this.poDetails = this.poDetails.map((item: any) => {
      const updatedItem = { ...item };

      // Update the specific cost value for this row
      if (updatedRow.DESCRIPTION) {
        const key = updatedRow.DESCRIPTION.toUpperCase();
        updatedItem[key] = (
          (Number(item.AMOUNT) / Number(this.newGrnData.NET_AMOUNT)) *
          Number(updatedRow.TOTAL)
        ).toFixed(2);
      }

      // Update the total cost for the item
      const sumCost = this.costingMethodDataGrid.reduce((sum: any, costItem: any) => {
        const costKey = costItem.DESCRIPTION.toUpperCase();
        return sum + (Number(updatedItem[costKey]) || 0);
      }, 0);

      updatedItem.TOTAL_COST = (Number(item.AMOUNT) + sumCost).toFixed(2);

      // Ensure QTY_RECEIVED is greater than zero to avoid division by zero
      if (Number(item.QUANTITY) > 0) {
        updatedItem.COST = (
          Number(updatedItem.TOTAL_COST) / Number(item.QUANTITY)
        ).toFixed(2);
      } else {
        updatedItem.COST = '0.00'; // Default value if QTY_RECEIVED is zero or undefined
      }

      return updatedItem;
    });

    // Trigger UI update
    this.ref.detectChanges();
  }

  onCloseCostPOpup() {
    this.costData = [];
    this.isCostPopUpOpened = false;
  }
}
