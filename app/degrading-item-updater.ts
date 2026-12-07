import { BaseItemUpdater } from './base-item-updater';
import { Item } from './item';

/**
 * An item that loses quality every day, and loses it twice as fast once expired
 * (the daily loss is applied a second time after the sell-by date).
 * The rate is the quality lost per day (1 for a normal item, 2 for a conjured one).
 */
export class DegradingItemUpdater extends BaseItemUpdater {
  constructor(private readonly dailyRate: number) {
    super();
  }

  protected updateQualityForTheDay(item: Item): void {
    this.decreaseQuality(item, this.dailyRate);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.decreaseQuality(item, this.dailyRate);
  }
}
