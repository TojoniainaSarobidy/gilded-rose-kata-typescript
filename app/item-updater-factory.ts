import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { Item } from './item';
import { ItemUpdater } from './item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_PREFIX = 'Conjured';

const DEFAULT_UPDATER: ItemUpdater = new DegradingItemUpdater(1);
const CONJURED_UPDATER: ItemUpdater = new DegradingItemUpdater(2);
const UPDATERS_BY_NAME: Map<string, ItemUpdater> = new Map<string, ItemUpdater>([
  [AGED_BRIE, new AgedBrieUpdater()],
  [SULFURAS, new SulfurasUpdater()],
  [BACKSTAGE_PASSES, new BackstagePassUpdater()],
]);

/**
 * Chooses the ItemUpdater matching an item.
 */
export class ItemUpdaterFactory {
  updaterFor(item: Item): ItemUpdater {
    if (item == null) {
      throw new TypeError('item');
    }
    if (item.name == null) {
      throw new TypeError('item name');
    }

    const updater = UPDATERS_BY_NAME.get(item.name);
    if (updater !== undefined) {
      return updater;
    }

    return item.name.startsWith(CONJURED_PREFIX) ? CONJURED_UPDATER : DEFAULT_UPDATER;
  }
}
