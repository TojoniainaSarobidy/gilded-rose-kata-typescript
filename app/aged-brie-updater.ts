import { BaseItemUpdater } from './base-item-updater';
import { Item } from './item';

export class AgedBrieUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    this.increaseQuality(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.increaseQuality(item);
  }
}
