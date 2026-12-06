import { Item, GildedRose } from '@/gilded-rose';

/**
 * Characterization tests: they freeze the current behavior of GildedRose.updateQuality()
 * so that it can be refactored without regressions.
 */
const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED = 'Conjured Mana Cake';
const NORMAL = '+5 Dexterity Vest';

function updateOnce(name: string, sellIn: number, quality: number): Item {
  const item = new Item(name, sellIn, quality);
  new GildedRose([item]).updateQuality();
  return item;
}

function expectState(item: Item, expectedSellIn: number, expectedQuality: number): void {
  expect(item.sellIn).toBe(expectedSellIn);
  expect(item.quality).toBe(expectedQuality);
}

describe('Gilded Rose', () => {
  describe('Normal item', () => {
    it('loses one quality and one sellIn per day', () => {
      expectState(updateOnce(NORMAL, 10, 20), 9, 19);
    });

    it('loses two quality once past the sell-by date', () => {
      expectState(updateOnce(NORMAL, 0, 20), -1, 18);
    });

    it('keeps degrading twice as fast when already expired', () => {
      expectState(updateOnce(NORMAL, -5, 20), -6, 18);
    });

    it('never has a negative quality', () => {
      expectState(updateOnce(NORMAL, 5, 0), 4, 0);
    });

    it('never has a negative quality once expired', () => {
      expectState(updateOnce(NORMAL, 0, 1), -1, 0);
      expectState(updateOnce(NORMAL, -1, 0), -2, 0);
    });
  });

  describe('Aged Brie', () => {
    it('gains one quality per day', () => {
      expectState(updateOnce(AGED_BRIE, 5, 10), 4, 11);
    });

    it('gains two quality once past the sell-by date', () => {
      expectState(updateOnce(AGED_BRIE, 0, 10), -1, 12);
    });

    it('never exceeds a quality of fifty', () => {
      expectState(updateOnce(AGED_BRIE, 5, 50), 4, 50);
    });

    it('never exceeds a quality of fifty once expired', () => {
      expectState(updateOnce(AGED_BRIE, 0, 49), -1, 50);
      expectState(updateOnce(AGED_BRIE, -1, 50), -2, 50);
    });
  });

  describe('Sulfuras', () => {
    it('never changes', () => {
      expectState(updateOnce(SULFURAS, 0, 80), 0, 80);
    });

    it('never changes even with a negative sellIn', () => {
      expectState(updateOnce(SULFURAS, -1, 80), -1, 80);
    });
  });

  describe('Backstage passes', () => {
    it('gain one quality when more than ten days are left', () => {
      expectState(updateOnce(BACKSTAGE, 15, 20), 14, 21);
      expectState(updateOnce(BACKSTAGE, 11, 20), 10, 21);
    });

    it('gain two quality when ten days or less are left', () => {
      expectState(updateOnce(BACKSTAGE, 10, 20), 9, 22);
      expectState(updateOnce(BACKSTAGE, 6, 20), 5, 22);
    });

    it('gain three quality when five days or less are left', () => {
      expectState(updateOnce(BACKSTAGE, 5, 20), 4, 23);
      expectState(updateOnce(BACKSTAGE, 1, 20), 0, 23);
    });

    it('drop to zero after the concert', () => {
      expectState(updateOnce(BACKSTAGE, 0, 20), -1, 0);
      expectState(updateOnce(BACKSTAGE, -1, 20), -2, 0);
    });

    it('never exceed a quality of fifty', () => {
      expectState(updateOnce(BACKSTAGE, 15, 50), 14, 50);
      expectState(updateOnce(BACKSTAGE, 10, 49), 9, 50);
      expectState(updateOnce(BACKSTAGE, 5, 48), 4, 50);
    });
  });

  describe('Conjured items', () => {
    it('lose two quality per day', () => {
      expectState(updateOnce(CONJURED, 10, 20), 9, 18);
    });

    it('lose four quality once past the sell-by date', () => {
      expectState(updateOnce(CONJURED, 0, 20), -1, 16);
      expectState(updateOnce(CONJURED, -3, 20), -4, 16);
    });

    it('never have a negative quality', () => {
      expectState(updateOnce(CONJURED, 5, 1), 4, 0);
      expectState(updateOnce(CONJURED, 5, 0), 4, 0);
      expectState(updateOnce(CONJURED, 0, 3), -1, 0);
    });

    it('include any item whose name starts with "Conjured"', () => {
      expectState(updateOnce('Conjured Elixir of the Mongoose', 5, 10), 4, 8);
    });
  });

  describe('Several items / several days', () => {
    it('updates each item of the inventory independently', () => {
      const items = [new Item(NORMAL, 10, 20), new Item(AGED_BRIE, 2, 0), new Item(SULFURAS, 0, 80)];
      new GildedRose(items).updateQuality();

      expectState(items[0], 9, 19);
      expectState(items[1], 1, 1);
      expectState(items[2], 0, 80);
    });

    it('degrades a normal item over several days across the sell-by date', () => {
      const item = new Item(NORMAL, 2, 10);
      const app = new GildedRose([item]);

      app.updateQuality(); // 1, 9
      app.updateQuality(); // 0, 8
      expectState(item, 0, 8);

      app.updateQuality(); // -1, 6
      expectState(item, -1, 6);
    });

    it('supports an empty inventory', () => {
      expect(() => new GildedRose([]).updateQuality()).not.toThrow();
    });
  });

  describe('Invalid input is reported, not hidden', () => {
    it('rejects a null inventory at construction', () => {
      expect(() => new GildedRose(null as unknown as Item[])).toThrow(TypeError);
    });

    it('rejects a null item', () => {
      const app = new GildedRose([null as unknown as Item]);
      expect(() => app.updateQuality()).toThrow(TypeError);
    });

    it('rejects an item without a name', () => {
      const app = new GildedRose([new Item(null as unknown as string, 5, 10)]);
      expect(() => app.updateQuality()).toThrow(TypeError);
    });
  });
});
