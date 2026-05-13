import { ShoppingItem } from '../interfaces/ShoppingItem';

// Glue Sticks - unit cost NZD 25
export class GlueSticks extends ShoppingItem {
  getName(): string {
    return 'Glue Sticks';
  }
  getUnitCost(): number {
    return 25;
  }
  getTotalCost(): number {
    return this.getUnitCost();
  }
}