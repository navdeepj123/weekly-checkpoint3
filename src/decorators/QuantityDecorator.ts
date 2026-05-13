import { ShoppingItem } from '../interfaces/ShoppingItem';

// Decorator class - wraps a ShoppingItem and multiplies cost by quantity
export class QuantityDecorator extends ShoppingItem {
  private item: ShoppingItem;
  private quantity: number;

  constructor(item: ShoppingItem, quantity: number) {
    super();
    this.item = item;
    this.quantity = quantity;
  }

  getName(): string {
    return this.item.getName();
  }

  getUnitCost(): number {
    return this.item.getUnitCost();
  }

  // Core decorator method - multiplies base cost by quantity
  getTotalCost(): number {
    return this.item.getTotalCost() * this.quantity;
  }
}