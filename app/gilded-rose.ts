import { Item } from './item';
import { ItemUpdaterFactory } from './item-updater-factory';

export { Item };

export class GildedRose {
  private readonly updaterFactory = new ItemUpdaterFactory();

  readonly items: Array<Item>;

  constructor(items: Array<Item> = []) {
    if (items == null) {
      throw new TypeError('items');
    }
    this.items = items;
  }

  updateQuality(): Array<Item> {
    for (const item of this.items) {
      this.updaterFactory.updaterFor(item).update(item);
    }

    return this.items;
  }
}
