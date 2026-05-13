// Abstract class used as base for all stationary items
// Decorator pattern base - all items must implement these methods
export abstract class ShoppingItem {
  abstract getName(): string;
  abstract getUnitCost(): number;
  abstract getTotalCost(): number;
}