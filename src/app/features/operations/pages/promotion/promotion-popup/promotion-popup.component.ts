import {
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { DataService } from 'src/app/services';

@Component({
  selector: 'app-promotion-popup',
  templateUrl: './promotion-popup.component.html',
  styleUrls: ['./promotion-popup.component.scss']
})
export class PromotionPopupComponent {
  @Input() isVisible: boolean = false;  // Controls visibility of the popup
  @Output() closePopup = new EventEmitter<void>();  // Emits when the popup is closed
  @Output() applyPromotion = new EventEmitter<void>();

  constructor(private dataservice:DataService){}

  ngOnInit(){}

  close() {
    this.closePopup.emit();  // Emit close event
  }

  apply() {
    this.applyPromotion.emit();  // Emit apply promotion event
    this.close();  // Close the popup
  }

}
