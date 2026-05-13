import { ShoppingItem } from '../interfaces/ShoppingItem';

// Exercise Books - unit cost NZD 30
export class ExerciseBooks extends ShoppingItem {
  getName(): string {
    return 'Exercise Books';
  }
  getUnitCost(): number {
    return 30;
  }
  getTotalCost(): number {
    return this.getUnitCost();
  }
}