import { ShoppingItem } from '../interfaces/ShoppingItem';

// Pencils - unit cost NZD 10
export class Pencils extends ShoppingItem {
  getName(): string {
    return 'Pencils';
  }
  getUnitCost(): number {
    return 10;
  }
  getTotalCost(): number {
    return this.getUnitCost();
  }
}