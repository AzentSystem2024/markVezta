import {
    AfterViewInit,
    ChangeDetectorRef,
    Component,
    ElementRef,
    EventEmitter,
    Input,
    OnChanges,
    OnInit,
    Output,
    SimpleChanges,
    ViewChild
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import {
    DxButtonComponent,
    DxDataGridComponent,
    DxNumberBoxComponent,
    DxSelectBoxComponent,
    DxTextBoxComponent,
    DxValidationGroupComponent
} from 'devextreme-angular';
import jsPDF from 'jspdf';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-view-credit-note',
  templateUrl: './view-credit-note.component.html',
  styleUrls: ['./view-credit-note.component.scss'],
})
export class ViewCreditNoteComponent
  implements OnInit, OnChanges, AfterViewInit
{
  @Output() popupClosed = new EventEmitter<void>();
  @Input() creditFormData: any;
  @ViewChild('itemsGridRef', { static: false })
  itemsGridRef!: DxDataGridComponent;
  @ViewChild('creditNoteGroup') invoiceFormGroup!: DxValidationGroupComponent;
  @ViewChild('invoiceBoxRef', { static: false })
  invoiceBoxRef!: DxTextBoxComponent;
  @ViewChild('customerRef', { static: false })
  customerRef!: DxSelectBoxComponent;
  @ViewChild('customerTypeRef', { static: false, read: ElementRef })
  customerTypeElementRef!: ElementRef;
  @ViewChild('distributorRef', { static: false })
  distributorRef!: DxSelectBoxComponent;
  @ViewChild('dueAmountRef', { static: false })
  dueAmountRef!: DxNumberBoxComponent;
  @ViewChild('narrationRef', { static: false })
  narrationRef!: DxTextBoxComponent;
  @ViewChild('saveButtonRef', { static: false })
  saveButtonRef!: DxButtonComponent;
  @Input() CreditNoteid!: number;

  dataGrid!: DxDataGridComponent;
  popupVisible = false;
  readonly allowedPageSizes: any = [5, 10, 'all'];
  displayMode: any = 'full';
  showPageSizeSelector = true;
  showHeaderFilter = true;
  showFilterRow = true;
  isFilterOpened = false;
  filterRowVisible: boolean = false;
  creditNoteList: any;
  ledgerList: any;
  customersList: any;
  dropdownOpened: boolean = false;
  customerType: 'Unit' | 'Dealer' = 'Unit';
  distributorList: any;
  selectedDistributorId: any;
  companyList: any;
  selectedCompanyId: any;
  invoiceNo: any;
  narration: string = '';
  transDate!: Date | string | number;
  dueAmount: number = 0;
  itemsGridData: any[] = [];
  noteDetails: any[] = [];
  newRowAdded: boolean = false;
  newRowIndex: any;
  pendingInvoices: any;
  invoicePopupVisible: boolean = false;
  userId: any;
  finId: any;
  selectedCustomerId: any;
  selectedInvoice!: string;
  sessionData: any;
  selected_vat_id: any;
  HSNCODE: any;
  hsnLoaded!: boolean;
  GST: any;
  showCGST: boolean = false;
  showSGST: boolean = false;
  showGST: boolean = false;
  logoBase64!: string;

  isPdfPopupVisible: boolean = false;
  pdfSrc: SafeResourceUrl | null = null;
  selectedCompany: any;
  companyState: any;
  companyStateID: any;
  netAmount: number = 0;
  roundedNetAmount: number = 0;
  subType: boolean = false;
  subTypeList: any;
  vatTitle: any;
  showSubType!: boolean;

  VatClass: any;

  constructor(
    private dataService: DataService,
    private cdr: ChangeDetectorRef,
    private sanitizer: DomSanitizer,
  ) {
    const userDataString = localStorage.getItem('userData');
    if (userDataString) {
      const userData = JSON.parse(userDataString);

      this.HSNCODE = userData.GeneralSettings.HSN_CODE;
      this.GST = userData.GeneralSettings.GST_PERC;
      this.hsnLoaded = true; // ADD THIS
    }

    this.sessionData_tax();
  }

  calculateTotal = (row: any) => {
    const amount = Number(row.Amount) || 0;
    const gst = this.calculateTaxAmount(row) || 0;
    return amount + gst;
  };

  calculateTaxAmount = (rowData: any) => {
    const amount = Number(rowData.Amount) || 0;
    const gstPerc = Number(rowData.GST_PERC) || 0;
    return +((amount * gstPerc) / 100).toFixed(2);
  };

  ngOnInit() {
    const userDataString = localStorage.getItem('userData');
    const userData = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    this.vatTitle = userData.GeneralSettings.VAT_TITLE;

    this.subType = userData.Configuration[0].SUB_TYPE_ID;
    this.showSubType = !!this.subType;
    if (userDataString) {
      const userData = JSON.parse(userDataString);
      const selectedCompany = userData?.SELECTED_COMPANY;

      if (selectedCompany?.COMPANY_ID) {
        this.companyList = [selectedCompany]; // Show only selected company
        this.selectedCompanyId = selectedCompany.COMPANY_ID;
      }

      // Also store USER_ID / FIN_ID if needed later
      this.userId = userData.USER_ID;
      this.finId = userData.FINANCIAL_YEARS?.[0]?.FIN_ID;
    }
    this.getCompanyListDropdown();
    this.getLedgerCodeDropdown();
    this.sessionData_tax();

    const imagePath = 'assets/markLogo.jpg';
    this.convertToBase64(imagePath).then((base64) => {
      this.logoBase64 = base64;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['creditFormData'] && this.creditFormData?.length) {
      const data = this.creditFormData[0];

      this.selectedCompanyId = data.COMPANY_ID;

      setTimeout(() => {
        this.itemsGridRef?.instance?.beginCustomLoading('Loading...');
      });

      // -----------------------------
      // BASIC FIELD BINDING
      // -----------------------------
      this.invoiceNo = String(data.INVOICE_NO);
      this.selectedInvoice = String(data.INVOICE_NO);
      this.transDate = new Date(data.TRANS_DATE);

      this.getPendingInvoices(data);

      // -----------------------------
      //  STEP 1: GET CUSTOMER STATE
      // -----------------------------
      this.companyStateID = this.selectedCompany?.STATE_ID;

      // -----------------------------
      //  STEP 2: APPLY GST
      // -----------------------------

      setTimeout(() => {
        const rawNet = Number(this.creditFormData[0].NET_AMOUNT) || 0;

        if (this.creditFormData[0].ROUND_OFF === true) {
          this.creditFormData[0].NET_AMOUNT = Math.round(rawNet);
        } else {
          this.creditFormData[0].NET_AMOUNT = rawNet;
        }
      });

      // -----------------------------
      // STEP 3: BUILD GRID ROWS
      // -----------------------------
      Promise.all([
        this.getLedgerCodeDropdown(),
        this.getVatPercentListPromise(), // 👈 create this
      ])
        .then(() => {
          this.noteDetails = (data.NOTE_DETAIL || []).map((item: any) => {
            const ledger = this.ledgerList.find(
              (l: any) => l.HEAD_ID === item.HEAD_ID,
            );

            const vatId = item.GST_ID ?? item.GST_PERC;

            const selectedVat = this.VatClass.find((v: any) => v.ID === vatId);

            const percent = Number(selectedVat?.DESCRIPTION) || 0;

            return {
              SL_NO: item.SL_NO,
              ledgerCode: ledger?.HEAD_CODE || '',
              ledgerName: ledger?.HEAD_NAME || '',
              particulars: item.REMARKS || '',
              Amount: item.AMOUNT || '',
              GST_PERC: percent,
              GST_ID: item.GST_PERC,
              CGST: item.CGST ?? 0,
              SGST: item.SGST ?? 0,
              gstAmount: item.GST_AMOUNT ?? 0,
              HSN_CODE: item.HSN_CODE,
              HEAD_ID: item.HEAD_ID,
              _isExisting: true,
            };
          });

          this.cdr.detectChanges();
        })
        .finally(() => {
          // STOP GRID LOADING
          this.itemsGridRef?.instance?.endCustomLoading();
        });

      // Load companies depending on Distributor
      this.getCompanyListDropdown(data.DISTRIBUTOR_ID);
    }
  }

  ngAfterViewInit(): void {
    // Wait for the grid and everything else to stabilize
    setTimeout(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (this.invoiceBoxRef?.instance) {
            this.invoiceBoxRef.instance.focus();
          }
        });
      });
    }, 500); // Delay long enough for grid rendering to complete
  }

  getCompanyListDropdown(selectedDistributorId?: number): void {
    const payload = {
      COMPANY_ID: this.selectedCompanyId,
    };

    this.dataService
      .getCustomerWithState(payload)
      .subscribe((response: any) => {
        this.distributorList = response || [];

        if (selectedDistributorId) {
          this.selectedDistributorId = selectedDistributorId;

          // FIND SELECTED DISTRIBUTOR
          const selectedDistributor = this.distributorList.find(
            (d: any) => d.ID === selectedDistributorId,
          );
          if (selectedDistributor) {
          }
          if (selectedDistributor) {
          } else {
            console.warn('Selected distributor not found in distributorList');
          }
        }

        this.cdr.detectChanges();
      });
  }
  
  sessionData_tax() {
    this.sessionData = JSON.parse(
      sessionStorage.getItem('savedUserData') || '{}',
    );
    this.selected_vat_id = this.sessionData.VAT_ID;
    this.selectedCompany = this.sessionData.SELECTED_COMPANY.COMPANY_ID;
    this.companyState = this.sessionData.SELECTED_COMPANY.STATE_NAME;
    this.GST = this.sessionData.GeneralSettings.GST_PERC;
  }

  addNewManualRow() {
    if (!this.noteDetails) {
      this.noteDetails = [];
    }

    const nextSlNo =
      this.noteDetails.length > 0
        ? Math.max(...this.noteDetails.map((r) => r.SL_NO)) + 1
        : 1;

    const newRow = {
      SL_NO: nextSlNo,
      ledgerCode: '',
      ledgerName: '',
      particulars: '',
      Amount: '',
      gstAmount: '',
      HEAD_ID: null,
    };

    // Force change detection
    this.noteDetails = [...this.noteDetails, newRow];
    setTimeout(() => {
      const grid = this.itemsGridRef?.instance;
      const newRowIndex = this.noteDetails.length - 1;
      grid?.editCell(newRowIndex, 'ledgerCode');
    }, 100);
  }

  formatAsDDMMYYYY(d: Date): string {
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  }

  onInvoiceEnterKey(event: any): void {
    if (event.event?.key === 'Enter') {
      setTimeout(() => {
        this.customerTypeElementRef?.nativeElement?.focus();
      }, 0);
    }
  }

  handleCustomerType(response: any): void {
    const data = response?.Data?.[0];
    if (!data) return;

    if (data.UNIT_ID && data.UNIT_ID !== 0) {
      this.customerType = 'Unit';
      this.selectedCompanyId = data.UNIT_ID;
      this.selectedDistributorId = null; // Clear distributor
    } else if (data.DISTRIBUTOR_ID && data.DISTRIBUTOR_ID !== 0) {
      this.customerType = 'Dealer';
      this.selectedDistributorId = data.DISTRIBUTOR_ID;
      this.selectedCompanyId = null; // Clear unit
    }
  }

  handleCustomerData(response: any): void {
    const data = response?.Data?.[0];
    if (!data) return;

    // UNIT case
    if (data.UNIT_ID && data.DISTRIBUTOR_ID === 0) {
      this.customerType = 'Unit';
      this.selectedCompanyId = data.UNIT_ID;
      this.selectedDistributorId = null;
    }
    // DISTRIBUTOR case
    else if (data.DISTRIBUTOR_ID && data.UNIT_ID === 0) {
      this.customerType = 'Dealer';
      this.selectedDistributorId = data.DISTRIBUTOR_ID;
      this.selectedCompanyId = null;
    }
  }

  onCustomerTypeKeyDown(event: any): void {
    if (event.event?.key === 'Enter') {
      setTimeout(() => {
        this.customerRef?.instance?.focus?.();
      }, 0);
    }
  }

  onCustomerKeyDown(event: any, type: 'Unit' | 'Dealer'): void {
    const instance = event.component;
    const grid = this.itemsGridRef?.instance;

    if (event.event?.key === 'Enter') {
      grid?.saveEditData(); // Commit pending grid changes

      if (!this.dropdownOpened) {
        this.dropdownOpened = true;
        setTimeout(() => instance.open(), 0);
      } else {
        this.dropdownOpened = false;
        setTimeout(() => {
          instance.close?.();
          setTimeout(() => this.dueAmountRef?.instance?.focus?.(), 0);
        }, 100);
      }
    }
  }

  onCustomerDropdownOpened() {
    this.dropdownOpened = true;
  }

  onCustomerSelected(e: any): void {
    if (this.dropdownOpened && this.customerRef?.instance?.close) {
      setTimeout(() => {
        this.customerRef.instance.close();
        this.dropdownOpened = false; // reset flag
      }, 100); // slight delay allows selection to settle
    }
  }

  onDueAmountKeyDown(event: any): void {
    if (event.event?.key === 'Enter') {
      setTimeout(() => {
        // Focus grid's first editable cell — SL_NO (first row, first col)
        this.itemsGridRef?.instance?.editCell(0, 'SL_NO');
      }, 0);
    }
  }

  getLedgerCodeDropdown(): Promise<void> {
    return new Promise((resolve) => {
      this.dataService.getActiveLedger().subscribe((response: any) => {
        this.ledgerList = response.Data;
        resolve();
      });
    });
  }

  getVatPercentListPromise(): Promise<void> {
    return new Promise((resolve) => {
      const payload = {
        COMPANY_ID: this.selectedCompanyId,
        NAME: 'VAT_PERC',
      };

      this.dataService.getDropdownData(payload).subscribe((data) => {
        this.VatClass = data.map((item: any) => ({
          ...item,
          VALUE: Number(item.DESCRIPTION),
          DESCRIPTION: Number(item.DESCRIPTION).toString(),
        }));
        resolve();
      });
    });
  }

  get calculatedNetAmount(): string {
    let totalAmount = 0;
    let totalGstAmount = 0;

    for (const row of this.noteDetails) {
      totalAmount += parseFloat(row.Amount) || 0;
      totalGstAmount += parseFloat(row.gstAmount) || 0;
    }

    return (totalAmount + totalGstAmount).toFixed(2); // returns a string
  }

  onEditorPreparing(e: any) {
    if (
      e.dataField === 'ledgerCode' ||
      e.dataField === 'ledgerName' ||
      e.dataField === 'particulars' ||
      e.dataField === 'Amount' ||
      e.dataField === 'gstAmount'
    ) {
      e.editorOptions = e.editorOptions || {};

      // Let the editor inherit row height naturally (no fixed height)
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
      e.editorOptions.onKeyDown = (event: any) => {
        if (event.event.key === 'Enter') {
          const grid: any = this.itemsGridRef?.instance;
          const visibleRows = grid.getVisibleRows();

          const rowIndex = visibleRows.findIndex(
            (r: any) => r?.data === e.row?.data,
          );
          setTimeout(() => {
            grid?.focus(grid.getCellElement(rowIndex, 'GST'));
          }, 50);
        }
      };
    }
    if (e.parentType !== 'dataRow') return;
    const rowIndex = e.row?.rowIndex;

    // ➤ SL_NO: Move to ledgerCode on Enter
    // if (e.dataField === 'SL_NO') {
    //   e.editorOptions.onKeyDown = (event: any) => {
    //     if (event.event.key === 'Enter') {
    //       const grid = this.itemsGridRef?.instance;
    //       const visibleRows = grid.getVisibleRows();

    //       const rowIndex = visibleRows.findIndex(
    //         (r) => r?.data === e.row?.data
    //       );
    //

    //       setTimeout(() => {
    //         grid.focus(grid.getCellElement(rowIndex, 'ledgerCode'));
    //       }, 50);
    //     }
    //   };
    // }

    // ➤ ledgerCode: open dropdown on Enter, move to ledgerName on second Enter
    if (e.dataField === 'ledgerCode') {
      let enterPressedOnce = false;

      e.editorOptions.onKeyDown = (event: any) => {
        if (event.event.key === 'Enter') {
          event.event.preventDefault();

          if (!enterPressedOnce) {
            enterPressedOnce = true;
            setTimeout(() => {
              if (event.component?.open) {
                event.component.open(); // open dropdown
              }
            }, 50);
          } else {
            enterPressedOnce = false;
            setTimeout(() => {
              this.itemsGridRef?.instance?.editCell(rowIndex, 'particulars');
            }, 50);
          }
        }
      };

      e.editorOptions.onValueChanged = (args: any) => {
        const selectedLedger = this.ledgerList.find(
          (item: any) => item.HEAD_CODE === args.value,
        );
        e.setValue(args.value);
        if (selectedLedger) {
          e.component.cellValue(
            rowIndex,
            'ledgerName',
            selectedLedger.HEAD_NAME,
          );
          setTimeout(() => {
            this.itemsGridRef?.instance?.editCell(rowIndex, 'particulars');
          }, 50);
        }
      };
    }

    // ➤ ledgerName: move to particulars on Enter
    if (e.dataField === 'ledgerName') {
      e.editorOptions.onKeyDown = (event: any) => {
        if (event.event.key === 'Enter') {
          event.event.preventDefault();
          // setTimeout(() => {
          //   this.itemsGridRef?.instance?.editCell(rowIndex, 'particulars');
          // }, 50);
        }
      };

      e.editorOptions.onValueChanged = (args: any) => {
        const selectedLedger = this.ledgerList.find(
          (item: any) => item.HEAD_NAME === args.value,
        );
        e.setValue(args.value);
        if (selectedLedger) {
          e.component.cellValue(
            rowIndex,
            'ledgerCode',
            selectedLedger.HEAD_CODE,
          );
        }
      };
    }

    if (e.dataField === 'particulars') {
      e.editorOptions.onKeyDown = (event: any) => {
        if (event.event.key === 'Enter') {
          const grid = e.component;
          const rowIndex = e.row.rowIndex;
          // Move focus to the "ledgerCode" column in the same row
          setTimeout(() => {
            grid.focus(grid.getCellElement(rowIndex, 'Amount'));
          });
        }
      };
    }
    if (e.dataField === 'Amount') {
      e.editorOptions.onKeyDown = (event: any) => {
        if (event.event.key === 'Enter') {
          const grid = e.component;
          const rowIndex = e.row.rowIndex;
          // Move focus to the "ledgerCode" column in the same row
          setTimeout(() => {
            grid.focus(grid.getCellElement(rowIndex, 'gstAmount'));
          });
        }
      };
      e.editorOptions.onValueChanged = (args: any) => {
        e.setValue(args.value);
        setTimeout(() => {}, 0);
      };
    }
    if (e.dataField === 'gstAmount') {
      e.editorOptions.onKeyDown = (event: any) => {
        if (event.event.key === 'Enter') {
          event.event.preventDefault();

          const grid = this.itemsGridRef?.instance;

          // ✅ Force the editor to lose focus and commit its value
          const editorElement = event.event.target as HTMLElement;
          editorElement.blur();

          // ✅ Delay to let grid register the committed value
          setTimeout(() => {
            grid?.saveEditData(); // Now the value is committed

            // ✅ Add new row manually
            const newRow = {
              SL_NO: this.noteDetails.length + 1,
              HEAD_ID: '',
              AMOUNT: '',
              GST_AMOUNT: '',
              REMARKS: '',
            };

            this.noteDetails.push(newRow);

            setTimeout(() => {
              grid.option('dataSource', [...this.noteDetails]);

              setTimeout(() => {
                const visibleRows = grid.getVisibleRows();
                const newRowIndex = visibleRows.findIndex(
                  (r) => r.data === newRow,
                );
                if (newRowIndex >= 0) {
                  grid.editCell(newRowIndex, 'ledgerCode');
                }
              }, 50);
            }, 50);
          }, 50); // Let blur + commit happen
        }
      };
      e.editorOptions.onValueChanged = (args: any) => {
        e.setValue(args.value);
        setTimeout(() => {}, 0);
      };
    }
  }

  onCompanySelected(event: any): void {
    const grid = this.itemsGridRef?.instance;
    const selectedId = event.value;
    this.creditFormData.UNIT_ID = selectedId;
    if (grid) {
      const editRowIndex = grid
        .getVisibleRows()
        .findIndex((row: any) => row.isEditing);
      if (editRowIndex !== -1) {
        grid.saveEditData(); // Save new row before changing company
      }
    }

    this.selectedCompanyId = event.value;
  }

  onDistributorSelected(event: any): void {
    const grid = this.itemsGridRef?.instance;
    this.selectedCustomerId = event.value;
    this.creditFormData.DISTRIBUTOR_ID = this.selectedCustomerId;
    if (grid) {
      const editRowIndex = grid
        .getVisibleRows()
        .findIndex((row: any) => row.isEditing);
      if (editRowIndex !== -1) {
        grid.saveEditData(); // Save new row before changing distributor
      }
    }

    this.selectedDistributorId = event.value;
  }

  onInitNewRow(e: any): void {
    this.newRowIndex = e.component.getRowIndexByKey(e.key);
  }

  openInvoicePopup() {
    this.getPendingInvoices(); // Ensure you load fresh data
    this.invoicePopupVisible = true;
  }

  getPendingInvoices(savedData?: any) {
    const payload = {
      CUST_ID: this.selectedCustomerId,
    };

    this.dataService
      .getPendingInvoiceList(payload)
      .subscribe((response: any) => {
        this.pendingInvoices = response.Data || [];

        // Ensure saved invoice is included in dropdown
        if (savedData && savedData.INVOICE_NO) {
          const exists = this.pendingInvoices.some(
            (inv: any) =>
              String(inv.INVOICE_NO) === String(savedData.INVOICE_NO),
          );

          if (!exists) {
            this.pendingInvoices = [
              ...this.pendingInvoices,
              {
                INVOICE_NO: String(savedData.INVOICE_NO),
                INVOICE_ID: savedData.INVOICE_ID,
                BALANCE_AMOUNT: savedData.DUE_AMOUNT,
              },
            ];
          }
        }

        // Reset binding after list is ready
        if (savedData) {
          this.invoiceNo = String(savedData.INVOICE_NO);
        }
      });
  }

  selectInvoice(e: any) {
    const selected = e.data;
    this.creditFormData.INVOICE_NO = selected.INVOICE_NO;
    this.creditFormData.DUE_AMOUNT = selected.BALANCE_AMOUNT;
    this.creditFormData.INVOICE_ID = selected.INVOICE_ID;
    this.invoicePopupVisible = false;
  }

  onApprovedChanged(e: any) {
    this.creditFormData.IS_APPROVED = e.value;
  }

  resetCreditNoteForm() {
    this.creditFormData = {
      TRANS_TYPE: 37,
      COMPANY_ID: 1,
      STORE_ID: 1,
      TRANS_DATE: new Date(),
      TRANS_STATUS: 1,
      PARTY_ID: 1,
      PARTY_NAME: '',
      NARRATION: '',
      INVOICE_ID: 0,
      INVOICE_NO: '',
      NOTE_DETAIL: [
        {
          SL_NO: '',
          HEAD_ID: '',
          AMOUNT: '',
          GST_AMOUNT: '',
          REMARKS: '',
        },
      ],
    };
  }

  cancel() {
    this.popupClosed.emit();
  }

  calculateNetAmount() {
    const details = this.noteDetails || [];
    let totalAmount = 0;
    let totalGST = 0;

    details.forEach((item: any) => {
      const amount = Number(item.Amount) || 0;
      const gstPerc = Number(item.GST_PERC) || 0;

      totalAmount += amount;
      totalGST += (amount * gstPerc) / 100;
    });

    // store raw net amount
    this.netAmount = +(totalAmount + totalGST).toFixed(2);

    // if already rounded in backend, apply round-off automatically
    if (this.creditFormData[0]?.ROUND_OFF) {
      this.roundedNetAmount = Math.round(this.netAmount);
    } else {
      this.roundedNetAmount = this.netAmount;
    }
  }

  onRoundOffChange() {
    if (this.creditFormData[0].ROUND_OFF) {
      this.roundedNetAmount = Math.round(this.netAmount);
    } else {
      this.roundedNetAmount = this.netAmount;
    }
  }

  viewPdf(): void {
    // this.isPdfPopupVisible = true;
    this.dataService
      .selectCreditNote(this.CreditNoteid)
      .subscribe((response: any) => {
        if (response) {
          this.pdfSrc = this.get_pdf(response.Data[0]); // Update iframe source
        }
      });
  }

  formatDateDDMMMyyyy(dateStr: string) {
    const date = new Date(dateStr);
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return `${date.getDate().toString().padStart(2, '0')}-${
      months[date.getMonth()]
    }-${date.getFullYear().toString().slice(-2)}`;
  }

  get_pdf(data: any): SafeResourceUrl {
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.width;
    let y = 10;

    // ======================================================
    // LOGO LEFT TOP
    // ======================================================
    const logoX = 18,
      logoY = 12,
      logoW = 30,
      logoH = 30;
    doc.setFillColor(225, 225, 225);
    doc.rect(logoX, logoY, logoW, logoH, 'F');
    doc.addImage(this.logoBase64, 'jpg', logoX, logoY, logoW, logoH);

    // CREDIT NOTE HEADING
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('CREDIT NOTE', pageWidth / 2, y + 25, { align: 'center' });

    // RIGHT HEADER INFO
    doc.setFontSize(10);
    const refX = pageWidth - 65;
    doc.text(`GST IN : ${data.GST_NO}`, refX, y + 5);
    doc.text(`CIN : ${data.CIN}`, refX, y + 11);
    doc.text(`PAN : ${data.PAN_NO}`, refX, y + 17);

    y += 33;

    // Horizontal Line
    doc.setDrawColor(0);
    doc.line(10, y, pageWidth - 10, y);
    y += 5;

    // ======================================================
    // BLUE SELLER BOX
    // ======================================================
    const blueX = 10,
      blueY = y,
      blueW = 100,
      blueH = 38;
    doc.setFillColor(204, 229, 255);
    doc.rect(blueX, blueY, blueW, blueH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(data.COMPANY_NAME, blueX + 3, blueY + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(data.ADDRESS1, blueX + 3, blueY + 13);
    doc.text(data.ADDRESS2, blueX + 3, blueY + 18);
    doc.text(data.ADDRESS3, blueX + 3, blueY + 23);
    doc.text(`GSTIN/UIN: ${data.GST_NO}`, blueX + 3, blueY + 28);
    doc.text(`State : ${data.CUST_STATE}, Code : 32`, blueX + 3, blueY + 33);
    doc.text(`E-Mail : ${data.EMAIL}`, blueX + 3, blueY + 38);

    // ======================================================
    // DISPATCH LEFT SIDE
    // ======================================================
    y = blueY + blueH + 12;
    let gap = 7;

    // ======================================================
    // NEW BLOCK — DISPATCHED FROM (Placed between Company box & Invoice Serial No)
    // ======================================================
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Dispatched From', 10, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);

    // Company Name & Address as dispatched details
    doc.text(data.COMPANY_NAME || '', 10, y + gap);
    doc.text(data.CUST_ADDRESS1 || '', 10, y + gap * 2);
    doc.text(data.CUST_ADDRESS2 || '', 10, y + gap * 3);
    doc.text(data.CUST_ADDRESS3 || '', 10, y + gap * 4);
    doc.text(`GSTIN/UIN : ${data.GST_NO || ''}`, 10, y + gap * 5);

    // Move Y DOWN for invoice section
    y = y + gap * 6 + 8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(`Invoice Serial No: ${data.INVOICE_NO}`, 10, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Invoice Date: ${data.TRANS_DATE}`, 10, y + gap);
    doc.text(`Vehicle No: ${data.VEHICLE_NO}`, 10, y + gap * 2);
    doc.text(`Mode of Transport: `, 10, y + gap * 3);

    const leftBlockBottom = y + gap * 4 + 10;

    // ======================================================
    // CONSIGNEE RIGHT
    // ======================================================
    let rightX = 125;
    let rightY = y - 90; // moves block further upward

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Consignee (Ship to)', rightX, rightY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(data.CUST_NAME, rightX, rightY + gap);
    doc.text(data.CUST_ADDRESS1, rightX, rightY + gap * 2);
    doc.text(data.CUST_ADDRESS2, rightX, rightY + gap * 3);
    doc.text(data.CUST_ADDRESS3, rightX, rightY + gap * 4);
    doc.text(`GSTIN/UIN : ${data.CUST_CODE}`, rightX, rightY + gap * 5);
    doc.text(`State : ${data.CUST_STATE}, Code : 32`, rightX, rightY + gap * 6);

    // ======================================================
    // BUYER BELOW CONSIGNEE
    // ======================================================
    let buyerY = rightY + gap * 7 + 4;

    doc.setFont('helvetica', 'bold');
    doc.text('Buyer (Bill to)', rightX, buyerY);

    doc.setFont('helvetica', 'normal');
    doc.text(data.CUST_NAME, rightX, buyerY + gap);
    doc.text(data.CUST_ADDRESS1, rightX, buyerY + gap * 2);
    doc.text(data.CUST_ADDRESS2, rightX, buyerY + gap * 3);
    doc.text(data.CUST_ADDRESS3, rightX, buyerY + gap * 4);
    doc.text(`GSTIN/UIN : ${data.CUST_CODE}`, rightX, buyerY + gap * 5);
    doc.text(`State : ${data.CUST_STATE}, Code : 32`, rightX, buyerY + gap * 6);

    y = Math.max(leftBlockBottom, buyerY + gap * 7 + 10);

    // ======================================================
    // MAIN TABLE (Screenshot Style)
    // ======================================================
    const columns = [
      'Ledger Code',
      'Ledger Name',
      'Particular',
      'Amount',
      'GST Amount',
      'CGST',
      'SGST',
      'HSN Code',
      'Total',
    ];

    const rows: any = [];

    data.NOTE_DETAIL.forEach((item: any) => {
      // --- GST SPLIT LOGIC ---
      let companyState = data.STATE_NAME; // from your object
      let customerState = data.CUST_STATE; // from API

      let isSameState = companyState === customerState;

      let cgst = '0.00';
      let sgst = '0.00';
      let igst = '0.00';

      if (isSameState) {
        cgst = (item.CGST || 0).toFixed(2);
        sgst = (item.SGST || 0).toFixed(2);
      } else {
        igst = ((item.CGST || 0) + (item.SGST || 0)).toFixed(2);
      }

      const totalValue = (item.AMOUNT || 0) + (item.GST_AMOUNT || 0);

      // --- TABLE ROW ---
      rows.push([
        item.LEDGER_CODE,
        item.LEDGER_NAME,
        item.REMARKS || '',
        item.AMOUNT.toFixed(2),
        item.GST_AMOUNT.toFixed(2),
        item.CGST.toFixed(2),
        item.SGST.toFixed(2),
        item.HSN_CODE || this.HSNCODE || '',
        totalValue.toFixed(2),

        cgst,
        sgst,
        igst,
      ]);
    });

    const footerRow = [
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      'Total',
      data.NET_AMOUNT.toFixed(2),
    ];

    (doc as any).autoTable({
      startY: y,
      head: [columns],
      body: rows,
      foot: [footerRow],
      theme: 'grid',
      margin: { left: 10, right: 10 },
      styles: { fontSize: 9 },
      headStyles: { fillColor: [230, 230, 230] },
      footStyles: {
        fillColor: [0, 180, 150], // same green color
        textColor: 255,
        fontStyle: 'bold',
        halign: 'right',
      },
      columnStyles: {
        8: { halign: 'right' }, // total column alignment
      },
    });

    y = (doc as any).lastAutoTable.finalY + 12;

    // ============================================================
    // 6) FOOTER – GST SUMMARY + RIGHT TOTAL (PERFECT ALIGNMENT)
    // ============================================================

    const footStartY = (doc as any).lastAutoTable.finalY + 15;

    // ---------------- LEFT GST SUMMARY TABLE ----------------
    let fx = 15;
    let fy = footStartY;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);

    // COLUMN POSITIONS (tight alignment)
    const gstCol = fx; // GST %
    const taxableCol = fx + 22; // Taxable Value
    const rateCol = fx + 50; // Rate %
    const amtCol = fx + 65; // Amount
    const totalCol = fx + 90; // Total Tax Amount

    doc.text('GST %', gstCol, fy);
    doc.text('Taxable Value', taxableCol, fy);
    doc.text('Rate', rateCol, fy);
    doc.text('Amount', amtCol, fy);
    doc.text('Total Tax Amount', totalCol, fy);

    // Move down for values
    fy += 7;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);

    // Values from CREDIT NOTE
    const taxable = data.NET_AMOUNT || 0;
    const gstAmount = data.NOTE_DETAIL[0].GST_AMOUNT || 0;
    const gstPerc = data.NOTE_DETAIL[0].CGST + data.NOTE_DETAIL[0].SGST; // Example: 2.5 + 2.5 = 5%

    // TABLE ROW VALUES
    doc.text(gstPerc.toFixed(2) + '%', gstCol, fy);
    doc.text(taxable.toFixed(2), taxableCol, fy);
    doc.text(gstPerc.toFixed(2) + '%', rateCol, fy);
    doc.text(gstAmount.toFixed(2), amtCol, fy);
    doc.text(gstAmount.toFixed(2), totalCol, fy);

    // Total Row
    fy += 7;
    doc.setFont('helvetica', 'bold');
    doc.text(taxable.toFixed(2), taxableCol, fy);
    doc.text(gstAmount.toFixed(2), amtCol, fy);
    doc.text(gstAmount.toFixed(2), totalCol, fy);

    // ---------------- RIGHT TOTAL SUMMARY ----------------

    let rx = pageWidth - 70;
    let ry = footStartY;

    const lblX = rx;
    const colonX = rx + 25;
    const valX = rx + 38;

    const netAmount = data.NET_AMOUNT || 0;

    // Get decimals
    const netDecimal = this.getDecimalPart(netAmount); // example -> .15
    const igstDecimal = this.getDecimalPart(gstAmount); // example -> .31

    // Add decimals
    const roundOffValue = (netDecimal + igstDecimal).toFixed(2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);

    // Taxable Value
    doc.text('Taxable Value', lblX, ry);
    doc.text(':', colonX, ry);
    doc.text(taxable.toFixed(2), valX, ry);

    // Total Tax
    ry += 6;
    doc.text('Total Tax', lblX, ry);
    doc.text(':', colonX, ry);
    doc.text(gstAmount.toFixed(2), valX, ry);

    // TCS
    ry += 6;
    doc.text('TCS', lblX, ry);
    doc.text(':', colonX, ry);
    doc.text((data.TCS || 0).toFixed(2), valX, ry);

    // Round Off
    ry += 6;
    doc.text('Round Off', lblX, ry);
    doc.text(':', colonX, ry);
    doc.text((roundOffValue || 0).toString(), valX, ry);

    const taxableValue = data.NET_AMOUNT || 0; // example: 100.12
    const fullInvoiceValue = taxableValue + gstAmount;
    // round-off version
    const roundedInvoiceValue = Math.floor(fullInvoiceValue);
    // Invoice Total
    ry += 8;
    doc.setFont('helvetica', 'bold');
    doc.text('Invoice Total', lblX, ry);
    doc.text(':', colonX, ry);
    if (data.ROUND_OFF === true) {
      doc.text(roundedInvoiceValue.toString(), valX, ry); // NO DECIMALS
    } else {
      doc.text(fullInvoiceValue.toFixed(2), valX, ry); // EXACT AMOUNT
    }

    // ---------------- AMOUNT IN WORDS ----------------

    let wordsY = ry + 15;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(
      'Whether the tax is payable on Reverse charge basis: No Amount of tax subject to reverse charge',
      15,
      wordsY,
    );

    // Amount in words line
    wordsY += 7;
    doc.text('Amount in words :', 15, wordsY);
    doc.setFont('helvetica', 'normal');
    doc.text(`INR ${this.numberToWords(data.NET_AMOUNT)} Only`, 60, wordsY);

    // ---------------- DECLARATION + REMARK ----------------
    let blockY = wordsY + 12;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('Declaration :', 15, blockY);

    blockY += 10;
    doc.text('Remark :', 15, blockY);

    doc.setFont('helvetica', 'normal');
    doc.text(data.NARRATION || '', 40, blockY);

    doc.setFont('helvetica', 'bold');
    doc.text(`For ${data.COMPANY_NAME}`, pageWidth - 95, blockY);

    // ---------------- SIGNATURE ----------------
    let sigY = blockY + 25;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(`For ${data.COMPANY_NAME}`, pageWidth - 95, sigY);

    sigY += 20;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('Authorised Signatory', pageWidth - 75, sigY);

    doc.output('dataurlnewwindow');
    // Return PDF
    const pdfBlob = doc.output('blob');
    const url = URL.createObjectURL(pdfBlob);
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  private async convertToBase64(path: string): Promise<string> {
    const response = await fetch(path);
    const blob = await response.blob();

    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(blob);
    });
  }

  numberToWords(amount: number): string {
    if (amount === 0) return 'Zero Rupees Only';

    const words = [
      '',
      'One',
      'Two',
      'Three',
      'Four',
      'Five',
      'Six',
      'Seven',
      'Eight',
      'Nine',
      'Ten',
      'Eleven',
      'Twelve',
      'Thirteen',
      'Fourteen',
      'Fifteen',
      'Sixteen',
      'Seventeen',
      'Eighteen',
      'Nineteen',
    ];

    const tens = [
      '',
      '',
      'Twenty',
      'Thirty',
      'Forty',
      'Fifty',
      'Sixty',
      'Seventy',
      'Eighty',
      'Ninety',
    ];

    function convert(num: number): string {
      if (num < 20) return words[num];
      if (num < 100)
        return (
          tens[Math.floor(num / 10)] + (num % 10 ? ' ' + words[num % 10] : '')
        );
      if (num < 1000)
        return (
          words[Math.floor(num / 100)] +
          ' Hundred' +
          (num % 100 ? ' ' + convert(num % 100) : '')
        );
      if (num < 100000)
        return (
          convert(Math.floor(num / 1000)) +
          ' Thousand' +
          (num % 1000 ? ' ' + convert(num % 1000) : '')
        );
      if (num < 10000000)
        return (
          convert(Math.floor(num / 100000)) +
          ' Lakh' +
          (num % 100000 ? ' ' + convert(num % 100000) : '')
        );
      return (
        convert(Math.floor(num / 10000000)) +
        ' Crore' +
        (num % 10000000 ? ' ' + convert(num % 10000000) : '')
      );
    }

    return convert(Math.floor(amount)) + ' Rupees Only';
  }

  getDecimalPart(num: number): number {
    const str = num.toFixed(2);
    const decimal = str.split('.')[1];
    return Number('0.' + decimal);
  }
}

