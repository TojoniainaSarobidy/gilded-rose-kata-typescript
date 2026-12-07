export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }

  toString(): string {
    return this.name + ', ' + this.sellIn + ', ' + this.quality;
  }
}
