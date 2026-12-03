import { Component } from '@angular/core';
import notify from 'devextreme/ui/notify';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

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
