class Item {
  constructor(name, sellIn, quality){
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

class Shop {
  constructor(items=[]){
    this.items = items;
  }

  updateQuality() {
    this.items.forEach(item => {
      if (item.name === 'Sulfuras, Hand of Ragnaros') return;

      item.sellIn -= 1;
      let decreaseRate = item.name.toLowerCase().includes('conjured') ? 2 : 1;

      if (item.name === 'Aged Brie') {
        this.increaseQuality(item);
        if (item.sellIn < 0) this.increaseQuality(item);
      } 
      else if (item.name === 'Backstage passes to a TAFKAL80ETC concert') {
        this.increaseQuality(item);
        if (item.sellIn < 10) this.increaseQuality(item);
        if (item.sellIn < 5) this.increaseQuality(item);
        if (item.sellIn < 0) item.quality = 0;
      } 
      else {
        // Objets normaux et Conjured
        let multiplier = item.sellIn < 0 ? 2 : 1;
        item.quality -= decreaseRate * multiplier;
      }

      this.applyLimits(item);
    });

    return this.items;
  }

  increaseQuality(item) {
    if (item.quality < 50) item.quality += 1;
  }

  applyLimits(item) {
    if (item.quality < 0) item.quality = 0;
    if (item.name !== 'Sulfuras, Hand of Ragnaros' && item.quality > 50) {
      item.quality = 50;
    }
  }
}

module.exports = {
  Item,
  Shop
}