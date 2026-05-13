import { ShoppingItem } from '../interfaces/ShoppingItem';

// Sharpener - unit cost NZD 18
export class Sharpener extends ShoppingItem {
  getName(): string {
    return 'Sharpener';
  }
  getUnitCost(): number {
    return 18;
  }
  getTotalCost(): number {
    return this.getUnitCost();
  }
}