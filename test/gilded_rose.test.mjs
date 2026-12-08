import { describe, test } from "vitest";
import { expect } from "chai";
import { Item, Shop } from "../src/gilded_rose.mjs";

const BRIE = "Aged Brie";
const SULFURAS = "Sulfuras, Hand of Ragnaros";
const BACKSTAGE = "Backstage passes to a TAFKAL80ETC concert";


function updateOnce(name, sellIn, quality) {
  const shop = new Shop([new Item(name, sellIn, quality)]);
  return shop.updateQuality()[0];
}

describe("Gilded Rose", () => {
  test("keeps the item name unchanged", () => {
    const item = updateOnce("foo", 0, 0);
    expect(item.name).to.equal("foo");
  });

  test("works with an empty shop", () => {
    expect(new Shop().updateQuality()).to.deep.equal([]);
  });

  test("updates every item in the shop", () => {
    const shop = new Shop([new Item("foo", 5, 10), new Item(BRIE, 5, 10)]);
    const [foo, brie] = shop.updateQuality();
    expect(foo.quality).to.equal(9);
    expect(brie.quality).to.equal(11);
  });

  describe("normal items", () => {
    test("sellIn decreases by 1", () => {
      expect(updateOnce("foo", 5, 10).sellIn).to.equal(4);
    });

    test("quality decreases by 1 before the sell date", () => {
      expect(updateOnce("foo", 5, 10).quality).to.equal(9);
    });

    test("quality decreases by 2 once the sell date has passed", () => {
      expect(updateOnce("foo", 0, 10).quality).to.equal(8);
      expect(updateOnce("foo", -1, 10).quality).to.equal(8);
    });

    test("quality is never negative (quality 0)", () => {
      expect(updateOnce("foo", 5, 0).quality).to.equal(0);
      expect(updateOnce("foo", 0, 0).quality).to.equal(0);
    });

    test("quality is never negative when degrading by 2 from quality 1", () => {
      expect(updateOnce("foo", 0, 1).quality).to.equal(0);
    });

    test("sellIn keeps going below zero", () => {
      expect(updateOnce("foo", 0, 5).sellIn).to.equal(-1);
    });
  });

  describe("Aged Brie", () => {
    test("quality increases by 1 before the sell date", () => {
      expect(updateOnce(BRIE, 5, 10).quality).to.equal(11);
    });

    test("quality increases by 2 once the sell date has passed", () => {
      expect(updateOnce(BRIE, 0, 10).quality).to.equal(12);
      expect(updateOnce(BRIE, -1, 10).quality).to.equal(12);
    });

    test("quality never exceeds 50", () => {
      expect(updateOnce(BRIE, 5, 50).quality).to.equal(50);
      expect(updateOnce(BRIE, 0, 50).quality).to.equal(50);
      expect(updateOnce(BRIE, 0, 49).quality).to.equal(50);
    });

    test("sellIn decreases by 1", () => {
      expect(updateOnce(BRIE, 5, 10).sellIn).to.equal(4);
    });
  });

  describe("Sulfuras", () => {
    test("quality never changes", () => {
      expect(updateOnce(SULFURAS, 5, 80).quality).to.equal(80);
      expect(updateOnce(SULFURAS, 0, 80).quality).to.equal(80);
      expect(updateOnce(SULFURAS, -1, 80).quality).to.equal(80);
      expect(updateOnce(SULFURAS, 100, 80).quality).to.equal(80);
    });

    test("sellIn never changes", () => {
      expect(updateOnce(SULFURAS, 5, 80).sellIn).to.equal(5);
      expect(updateOnce(SULFURAS, 0, 80).sellIn).to.equal(0);
      expect(updateOnce(SULFURAS, -1, 80).sellIn).to.equal(-1);
    });
  });

  describe("Backstage passes", () => {
    test("quality increases by 1 when there are more than 10 days left", () => {
      expect(updateOnce(BACKSTAGE, 11, 20).quality).to.equal(21);
      expect(updateOnce(BACKSTAGE, 15, 20).quality).to.equal(21);
    });

    test("quality increases by 2 when there are 10 to 6 days left", () => {
      expect(updateOnce(BACKSTAGE, 10, 20).quality).to.equal(22);
      expect(updateOnce(BACKSTAGE, 6, 20).quality).to.equal(22);
    });

    test("quality increases by 3 when there are 5 to 1 days left", () => {
      expect(updateOnce(BACKSTAGE, 5, 20).quality).to.equal(23);
      expect(updateOnce(BACKSTAGE, 1, 20).quality).to.equal(23);
    });

    test("quality drops to 0 after the concert", () => {
      expect(updateOnce(BACKSTAGE, 0, 20).quality).to.equal(0);
      expect(updateOnce(BACKSTAGE, -1, 20).quality).to.equal(0);
    });


    test("quality never exceeds 50", () => {
      expect(updateOnce(BACKSTAGE, 15, 50).quality).to.equal(50);
      expect(updateOnce(BACKSTAGE, 10, 49).quality).to.equal(50);
      expect(updateOnce(BACKSTAGE, 10, 50).quality).to.equal(50);
      expect(updateOnce(BACKSTAGE, 5, 48).quality).to.equal(50);
      expect(updateOnce(BACKSTAGE, 5, 49).quality).to.equal(50);
      expect(updateOnce(BACKSTAGE, 5, 50).quality).to.equal(50);
    });

    test("sellIn decreases by 1", () => {
      expect(updateOnce(BACKSTAGE, 11, 20).sellIn).to.equal(10);
    });
  });


  describe("Conjured items (not implemented yet)", () => {
    test("currently degrade like normal items", () => {
      expect(updateOnce("Conjured Mana Cake", 5, 10).quality).to.equal(9);
      expect(updateOnce("Conjured Mana Cake", 0, 10).quality).to.equal(8);
    });
  });
});