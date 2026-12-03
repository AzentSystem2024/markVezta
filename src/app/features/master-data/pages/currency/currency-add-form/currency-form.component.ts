import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-currency-form',
  templateUrl: './currency-form.component.html',
  styleUrls: ['./currency-form.component.scss']
})
export class CurrencyFormComponent {
  currency: any;
  stateForm!: FormGroup;
  formCurrencyData: any = {
    CODE: '',
    SYMBOL: '',
    DESCRIPTION: '',
    FRACTION_UNIT: '',
    EXCHANGE: ''
  };
  numericPattern: string = '^-?\\d*\\.?\\d+$';
  exchangeError: string;

  constructor(private fb: FormBuilder, private service: DataService) { }

  newCurrency = this.formCurrencyData;

  getNewCurrencyData = () => ({ ...this.newCurrency });

  ngOnInit(): void {
    this.showCurrency();
  }

  showCurrency() {
    this.service.getCurrencyData().subscribe((response: any) => {
      this.currency = response;
    });
  }

  get f() {
    return this.stateForm.controls;
  }

  validateExchange(value: string) {
    const numericPattern = /^\d+$/;
    if (!numericPattern.test(value)) {
      this.exchangeError = 'Exchange must be a number.';
    } else {
      this.exchangeError = '';
    }
  }

  validateCodeExists = (e: any) => {
    if (!e.value) return true;

    const inputCode = e.value.toString().trim().toUpperCase();

    const exists = this.currency?.some(
      (item: any) => item.CODE?.toUpperCase() === inputCode
    );

    return !exists; // return false → validation error
  };

   validateSymbolExists = (e: any) => {
    if (!e.value) return true;

    const inputCode = e.value.toString().trim().toUpperCase();

    const exists = this.currency?.some(
      (item: any) => item.SYMBOL?.toUpperCase() === inputCode
    );

    return !exists; // return false → validation error
  };

  get exchangeControl() {
    return this.stateForm.get('EXCHANGE');
  }
}
