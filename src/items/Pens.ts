import { ShoppingItem } from '../interfaces/ShoppingItem';

// Pens - unit cost NZD 12
export class Pens extends ShoppingItem {
  getName(): string {
    return 'Pens';
  }
  getUnitCost(): number {
    return 12;
  }
  getTotalCost(): number {
    return this.getUnitCost();
  }
}