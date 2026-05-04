import { Item, GildedRose } from '@/gilded-rose';

describe('Conjured item', () => {
  it('should degrade twice as fast', () => {
    const gildedRose = new GildedRose([new Item('Conjured Mana Cake', 5, 20)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(18);
  })
})

describe('Conjured item', () => {
  it('should degrade four times as fast after sell date', () => {
    const gildedRose = new GildedRose([new Item('Conjured Mana Cake', 0, 20)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(16);
  })
})

describe('Conjured item', () => {
  it('quality should never below zero', () => {
    const gildedRose = new GildedRose([new Item('Conjured Mana Cake', 0, 1)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(0);
  })
})

// ━━ Legacy logic tests ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
describe('Item sell in date', () => {
  it('should go down by 1', () => {
    const gildedRose = new GildedRose([new Item('Iron Sword', 0, 4)])
    const items = gildedRose.updateQuality();
    expect(items[0].sellIn).toBe(-1);
  })
})

describe('Item quality', () => {
  it('should degrade', () => {
    const gildedRose = new GildedRose([new Item('Iron Sword', 10, 4)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(3);
  })
})

describe('Item quality', () => {
  it('should degrade twice as fast after the sell in date', () => {
    const gildedRose = new GildedRose([new Item('Iron Sword', 0, 4)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(2);
  })
})

describe('Item quality', () => {
  it('should never be below negative', () => {
    const gildedRose = new GildedRose([new Item('Iron Sword', 0, 0)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(0);
  })
})

describe('Item quality', () => {
  it('should never more than 50', () => {
    const gildedRose = new GildedRose([new Item('Iron Sword', 0, 100)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(50);
  })
})

// ━━ Sulfuras ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
describe('Sulfuras, Hand of Ragnaros', () => {
  it('should never decrease in quality', () => {
    const gildedRose = new GildedRose([new Item('Sulfuras, Hand of Ragnaros', 0, 80)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(80);
  })
})

describe('Sulfuras, Hand of Ragnaros', () => {
  it('quality should always be 80', () => {
    const gildedRose = new GildedRose([new Item('Sulfuras, Hand of Ragnaros', 0, 100)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(80);
  })
})

// ━━ Aged Brie ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
describe('Aged Brie', () => {
  it('quality increases by 2 with time', () => {
    const gildedRose = new GildedRose([new Item('Aged Brie', 0, 4)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(6);
  })
})

describe('Aged Brie', () => {
  it('quality should not grow beyond 50', () => {
    const gildedRose = new GildedRose([new Item('Aged Brie', 0, 50)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(50);
  })
})

// ━━ Backstage passes ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
describe('Backstage passes to a TAFKAL80ETC concert', () => {
  it('quality increase by 2 when there are 10 days or less', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 10, 10)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(12);
  })
})

describe('Backstage passes to a TAFKAL80ETC concert', () => {
  it('quality increase by 3 when there are 5 days or less', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 5, 10)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(13);
  })
})

describe('Backstage passes to a TAFKAL80ETC concert', () => {
  it('quality increase drops to 0 after the concert', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 0, 10)])
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(0);
  })
})
