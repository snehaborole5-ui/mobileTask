import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Mobile } from '../model/mobile.model';

@Component({
  selector: 'app-mobile-card',
  templateUrl: './mobile-card.component.html',
  styleUrls: ['./mobile-card.component.css']
})
export class MobileCardComponent {

  @Input() mobileData!: Mobile;


  @Output() editEvent = new EventEmitter<Mobile>();
  @Output() removeEvent = new EventEmitter<number>();

  onEdit() {
    this.editEvent.emit(this.mobileData);
  }

  onRemove() {
    this.removeEvent.emit(this.mobileData.id);
  }
}