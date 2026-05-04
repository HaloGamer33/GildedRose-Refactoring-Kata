export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i]
      switch (item.name) {
        case ('Aged Brie'):
          this.items[i] = this.updateBrie(item)
          break;
        case ('Sulfuras, Hand of Ragnaros'):
          this.items[i] = this.updateSulfuras(item)
          break;
        case ('Backstage passes to a TAFKAL80ETC concert'):
          this.items[i] = this.updateBackstagePass(item)
          break;
        case ('Conjured Mana Cake'):
          this.items[i] = this.updateConjured(item)
          break;
        default:
          this.items[i] = this.updateItem(item)
          break;
      }
    }

    return this.items
  }

  updateItem(item: Item) {
    if (item.sellIn <= 0) {
      item.quality -= 2;
    } else {
      item.quality -= 1;
    }
    item.sellIn -= 1;
    if (item.quality < 0) {
      item.quality = 0
    }
    if (item.quality > 50) {
      item.quality = 50
    }
    return item;
  }
  updateBrie(item: Item) {
    if (item.sellIn > 0) {
      item.quality += 1;
    }
    if (item.sellIn <= 0) {
      item.quality += 2;
    }
    if (item.quality > 50) {
      item.quality = 50
    }
    item.sellIn -= 1;
    return item;
  }
  updateSulfuras(item: Item) {
    item.quality = 80
    return item;
  }
  updateBackstagePass(item: Item) {
    if (item.sellIn > 10) {
      item.quality += 1
    }
    if (item.sellIn <= 10 && item.sellIn > 5) {
      item.quality += 2
    }
    if (item.sellIn <= 5) {
      item.quality += 3
    }
    if (item.sellIn <= 0) {
      item.quality = 0
    }
    if (item.quality > 50) {
      item.quality = 50
    }
    item.sellIn -= 1;
    return item;
  }
  updateConjured(item: Item) {
    if (item.sellIn <= 0) {
      item.quality -= 4;
    } else {
      item.quality -= 2;
    }
    item.sellIn -= 1;
    if (item.quality < 0) {
      item.quality = 0
    }
    if (item.quality > 50) {
      item.quality = 50
    }
    return item;
  }
}
