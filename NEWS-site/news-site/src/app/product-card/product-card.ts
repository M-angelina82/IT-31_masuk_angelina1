import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  @Input() name!: string;
  @Input() price!: number;

  @Output() bought = new EventEmitter<void>();

  onBuy(): void {
    this.bought.emit();
  }
}