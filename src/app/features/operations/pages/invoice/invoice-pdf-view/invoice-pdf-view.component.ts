import { Component } from '@angular/core';

@Component({
  selector: 'app-invoice-pdf-view',
  templateUrl: './invoice-pdf-view.component.html',
  styleUrls: ['./invoice-pdf-view.component.scss']
})
export class InvoicePdfViewComponent {
  selectedInvoice: any;
  isViewInvoice : boolean = false ;
  viewPdf(){}
}
